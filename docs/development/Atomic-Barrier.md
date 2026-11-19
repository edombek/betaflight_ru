# Реализация атомарного барьера {#atomic-barrier-implementation}

```
static int markme_bar = 0;
static int markme = 0;

markme++;
// (1) markme is read into register, but not changed
markme_bar++;
// markme_bar is read from memory and incremented
ATOMIC_BLOCK_NB(NVIC_PRIO_TIMER) {
   ATOMIC_BARRIER(markme_bar);
// start of ATOMIC_BLOCK_NB scope:
//  markme_bar is stored into memory (it is input/output - "+m" output operand - of asm volatile)
//  BASEPRI is saved into temporary variable
//  BASEPRI_MAX is decremented to NVIC_PRIO_TIMER (if it is higher than NVIC_PRIO_TIMER or zero; lower number means higher priority on ARM)
   markme++;
// nothing happens, markme value is not needed yet
   markme_bar++;
// (2) markme_bar re-read from memory (ATOMIC_BARRIER marked it as modified - "+m" output operand of asm volatile)
//  and incremented

// end of ATOMIC_BLOCK_NB scope:
//  markme_bar is stored into memory (cleanup function from ATOMIC_BARRIER) / input "m" operand), but kept for later use in register
//    (actually markme_bar+1 is stored and pre-increment value kept in register)
// BASEPRI value is restored
};

markme++;
// register value read in (1) is incremented by 3
markme_bar++;
// register value read in (2) is incremented (actually +=2, because register contains pre-increment value)

// markme and markme_bar are stored into memory
```

# Предупреждение об атомарном барьере {#atomic-barrier-warning}

Конструкция ATOMIC_BLOCK/ATOMIC_BARRIER зависит от расширений gcc. Она опирается на cleanup-функцию gcc (`attribute ((cleanup))`) и предполагает, что обработчик очистки вызывается при выходе из блока, даже если связанная переменная устранена.

Есть (немного параноидальное) защитное предупреждение, гарантирующее, что сгенерированный ассемблер вручную проверяется на новой версии gcc. Предполагается, что проверять нужно только основные версии gcc.

Если GCC обновлён и при компиляции появляется предупреждение, нужно проверить сгенерированный ассемблерный код.

e.g.

```
%% serial_softserial.c
warning "Please verify that ATOMIC_BARRIER works as intended"
```

Для проверки действуйте согласно обсуждению в issue #167, где сказано:

Надеюсь, достаточно проверить, что оптимизированная переменная по-прежнему имеет код очистки в конце области видимости.

```
static int markme=0;
markme++;
ATOMIC_BLOCK_NB(0xff) {
   ATOMIC_BARRIER(markme);
   markme++;
};
markme++;
```

передайте `-save-temps=obj` (или `-save-temps=cwd`, но тогда множество файлов окажется в одном каталоге с makefile) на шаг компоновки gcc (используется LTO), найдите получившийся `*.ltrans*.ltrans.s` (ищите по `markme`, в linux он оказывается в `/tmp`) и проверьте, что сгенерированная последовательность ассемблера такова:

```
                 MSR basepri_max, r3
# (possibly markme address load)
                # barier (markme) start

# (increment markme, load and store to memory)
        ldr     r2, [r3]
        adds    r0, r2, #1
        str     r0, [r3]

                # barier(markme)  end
                MSR basepri, r3

# (markme value should be cached in register on next increment)
```

Барьер # barrier(markme) должен окружать код доступа и находиться внутри инструкций MSR basepri.

Похожий подход используется для ATOMIC_BLOCK в библиотеках avr, поэтому gcc не должен нарушать это поведение.

По моему мнению, attribute(cleanup) и asm volatile определены так, что это должно гарантироваться.

attribute(cleanup), вероятно, более безопасный способ реализации атомарных секций — другая возможность явно расставлять барьеры в коде, но это может (и в итоге приведёт) к пропущенному восстановлению barrier/basepri на одном и том же пути, создавая очень трудно находимую ошибку.

Код 'MEMORY_BARRIER()' можно опустить при использовании 'ATOMIC_BLOCK' (с полными барьерами памяти), но лучше явно указывать, какая память защищена барьером. gcc 5 может использовать это знание, чтобы значительно улучшить генерируемый код.
