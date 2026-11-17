import React from 'react';
import BetaflightLayout from '../components/Layout';
import HomepageFeature from '../components/HomepageFeature';

export default function Support() {
  return (
    <BetaflightLayout>
      <div className="m-auto p-6 mt-0 xl:mt-16 w-full max-w-6xl">
        <HomepageFeature blur title="Поддержка">
          <div className="w-full max-w-5xl">
            <div className="space-y-8 text-sm leading-relaxed">
              <section id="delete-account" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-primary-600 mt-8 mb-4">Удаление аккаунта Betaflight</h2>
                <div className="bg-neutral-500/5 p-4 rounded-lg space-y-4">
                  <p>Вы можете в любой момент удалить аккаунт Betaflight, который используете в приложении Betaflight, вместе со всеми связанными данными.</p>
                  <div>
                    <h3 className="text-xl font-bold text-primary-600 mb-3">Как удалить аккаунт</h3>
                    <ul className="list-disc ml-8 space-y-1">
                      <li>
                        <strong>В приложении Betaflight:</strong> откройте меню аккаунта, выберите <strong>Профиль</strong>, затем <strong>Удалить аккаунт</strong> и подтвердите.
                      </li>
                      <li>
                        <strong>В веб-версии:</strong> перейдите на{' '}
                        <a className="fancy-link" target="_blank" rel="noopener noreferrer" href="https://app.betaflight.com/delete">
                          app.betaflight.com/delete
                        </a>
                        , войдите, выберите <strong>Удалить аккаунт</strong> и подтвердите.
                      </li>
                      <li>
                        <strong>По электронной почте:</strong> напишите на{' '}
                        <a className="fancy-link" href="mailto:privacy@betaflight.com">
                          privacy@betaflight.com
                        </a>{' '}
                        с адреса, указанного в аккаунте, и попросите удалить его.
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary-600 mb-3">Что удаляется</h3>
                    <p className="mb-2">
                      При удалении аккаунта безвозвратно удаляются профиль (имя, адрес электронной почты, почтовый адрес, страна и аватар), ключи доступа, токены входа и облачные резервные копии с
                      серверов Betaflight. Удаление завершается в течение 30 дней.
                    </p>
                    <p>
                      Анонимная статистика использования приложения основана на случайном идентификаторе установки, не связанном с вашим аккаунтом, поэтому её это не затрагивает. Её можно отключить в
                      настройках приложения.
                    </p>
                  </div>
                  <p>
                    Подробнее о том, какие данные мы храним, см. в{' '}
                    <a className="fancy-link" href="/privacy">
                      Политике конфиденциальности
                    </a>
                    .
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-600 mt-8 mb-4">Как получить помощь</h2>
                <ul className="list-disc ml-8 space-y-1">
                  <li>
                    Проверьте, поддерживается ли ваш полётный контроллер, в руководстве по{' '}
                    <a className="fancy-link" href="/docs/wiki/getting-started/hardware-support">
                      поддержке оборудования
                    </a>
                    .
                  </li>
                  <li>
                    Изучите{' '}
                    <a className="fancy-link" href="/docs/wiki">
                      документацию
                    </a>{' '}
                    — там есть руководства по настройке, тюнингу и устранению неполадок.
                  </li>
                  <li>
                    Сообщите об ошибке или предложите функцию на GitHub для{' '}
                    <a className="fancy-link" target="_blank" rel="noopener noreferrer" href="https://github.com/betaflight/betaflight-configurator/issues">
                      приложения Betaflight
                    </a>{' '}
                    или{' '}
                    <a className="fancy-link" target="_blank" rel="noopener noreferrer" href="https://github.com/betaflight/betaflight/issues">
                      прошивки
                    </a>
                    .
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </HomepageFeature>
      </div>
    </BetaflightLayout>
  );
}
