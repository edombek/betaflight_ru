# Анализ покрытия тестами {#test-coverage-analysis}

Есть множество способов анализировать покрытие тестами и создавать различные отчёты. Руководства доступны из разных источников; хороший обзор и подборка ссылок есть в Википедии:

https://en.wikipedia.org/wiki/Gcov

Простой отчёт для одного теста можно, например, получить такой командой:

```
gcov -s src/main/sensors -o obj/test/ battery_unittest.cc
```

Чтобы получить отчёт о покрытии в формате XML, пригодный для плагина Cobertura в Jenkins, нужно установить с github Python-скрипт «gcovr»:

https://github.com/gcovr/gcovr/tree/dev

Пример использования в Jenkins:

```
/gcovr-install-path/gcovr/scripts/gcovr obj/test --root=src/main -x > coverage.xml
```

Есть много других способов создавать отчёты о покрытии в других форматах, например HTML и т. п.
