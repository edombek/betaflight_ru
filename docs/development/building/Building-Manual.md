# Сборка PDF-руководства {#building-pdf-manual}

PDF-файл руководства создаётся путём объединения соответствующих markdown-файлов и преобразования результата с помощью Gimli в итоговый PDF. Эти шаги автоматически выполняет скрипт `build_docs.sh`, расположенный в корне репозитория рядом с Makefile.

## Требования и установка {#requirements--installation}

Для создания PDF используется Gimli. Его можно установить через ruby gems. В системах на базе Debian шаги установки такие:

```bash
    sudo apt-get install ruby1.9.1 ruby1.9.1-dev rubygems zlib1g-dev wkhtmltopdf libxml2-dev libxslt-dev
    sudo gem1.9.1 install gimli
```

## Конфигурация {#configuration}

Все markdown-файлы нужно зарегистрировать в файле `build_manual.sh` по отдельности, изменив переменную/массив `doc_files`:

```bash
doc_files=( 'Configuration.md'
	'Board - CC3D.md'
	'...'
	'...'
)
```
