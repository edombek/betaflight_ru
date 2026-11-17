# Использование светодиодов на полётном контроллере Betaflight {#betaflight-flight-controller-led-usage}

На полётных контроллерах Betaflight обычно есть два светодиода, иногда три — они обозначают состояния, описанные ниже.

FC реализуют как минимум один светодиод для индикации активности. Второй — желателен, третий — опционален.

| Номер LED | Цвет     | Обязателен | Функция                                                                                                                                                                                                                                                                                                                        |
| :-------- | :------- | :--------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0         | Синий    | Да         | Мигает 5 раз при запуске<br/>Горит при армировании<br/>Мигает при предупреждении<br/>Мигает во время passthrough ESC<br/>Мигает при активности USB MSC<br/>Показывает активность при последовательном passthrough<br/>Показывает активность Rx для serial 4way<br/>Мигает во время привязки Spektrum<br/>Мигает при Hard Fault |
| 1         | Зелёный  | Желателен  | Мигает 5 раз при запуске<br/>Показывает активность Tx для serial 4way<br/>Мигает при Hard Fault                                                                                                                                                                                                                                |
| 2         | Янтарный | Нет        | Обычно горит<br/>Мигает во время привязки Spektrum<br/>Мигает при Hard Fault                                                                                                                                                                                                                                                   |

Коды ошибок показываются короткой вспышкой на 100 мс, а затем серией вспышек по 250 мс согласно таблице ниже.

| Ошибка                               | Число вспышек |
| :----------------------------------- | :------------ |
| FAILURE_MISSING_ACC                  | 1             |
| FAILURE_ACC_INIT                     | 2             |
| FAILURE_ACC_INCOMPATIBLE             | 3             |
| FAILURE_INVALID_EEPROM_CONTENTS      | 4             |
| FAILURE_CONFIG_STORE_FAILURE         | 5             |
| FAILURE_GYRO_INIT_FAILED             | 6             |
| FAILURE_FLASH_READ_FAILED            | 7             |
| FAILURE_FLASH_WRITE_FAILED           | 8             |
| FAILURE_FLASH_INIT_FAILED            | 9             |
| FAILURE_EXTERNAL_FLASH_READ_FAILED   | 10            |
| FAILURE_EXTERNAL_FLASH_WRITE_FAILED  | 11            |
| FAILURE_EXTERNAL_FLASH_INIT_FAILED   | 12            |
| FAILURE_SDCARD_READ_FAILED           | 13            |
| FAILURE_SDCARD_WRITE_FAILED          | 14            |
| FAILURE_SDCARD_INITIALISATION_FAILED | 15            |
| FAILURE_SDCARD_REQUIRED              | 16            |
