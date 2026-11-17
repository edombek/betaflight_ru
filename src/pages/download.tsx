import React, { useMemo } from 'react';
import { Cog6ToothIcon, DocumentTextIcon, ExclamationCircleIcon, PresentationChartLineIcon, PlayIcon } from '@heroicons/react/24/solid';
import { useMediaQuery } from 'react-responsive';
import YouTube from 'react-youtube';
import HomepageFeature from '../components/HomepageFeature';
import BetaflightLayout from '../components/Layout';
import AboutCard from '../components/AboutCard';

type IconElementFeatureProps = {
  Icon: React.ElementType<{ className?: string }>;
  title: string;
  description?: string;
  link?: {
    text: string;
    href: string;
    icon?: React.ElementType<{ className?: string }>;
  };
  children?: React.ReactNode;
};

function IconElementFeature({ Icon, title, description, link, children }: IconElementFeatureProps): JSX.Element {
  return (
    <div className="flex">
      <Icon className="h-[2rem] w-[2rem] min-w-[2rem] min-h-[2rem] text-primary-600"></Icon>
      <div className="ml-2">
        <div className="text-lg font-bold mb-2 text-primary-600">{title}</div>
        {description && <div className="mb-2">{description}</div>}
        {link && (
          <a className="fancy-link no-underline flex items-center" href={link.href}>
            {link.icon && <link.icon className="h-4 w-4 mr-2"></link.icon>}
            {link.text}
          </a>
        )}
        {children}
      </div>
    </div>
  );
}

export default function Media() {
  const isXl = useMediaQuery({ query: '(min-width: 1024px)' });

  const videoSize = useMemo(() => {
    if (isXl) {
      return {
        width: 640,
        height: 400,
      };
    } else {
      return {
        width: 320,
        height: 200,
      };
    }
  }, [isXl]);

  return (
    <BetaflightLayout>
      <div className="m-auto p-6 mt-0 xl:mt-16">
        {/* Start Downloads block */}

        <HomepageFeature blur title="Загрузки">
          <div className="grid max-w-fit grid-cols-1 md:grid-cols-2 gap-x-4">
            <div className="flex flex-col space-y-4">
              <IconElementFeature title="Betaflight App" Icon={Cog6ToothIcon}>
                <div className="flex flex-col">
                  <div className="flex flex-row space-x-1 mt-0">
                    <span>
                      Betaflight App — приложение для Windows/macOS/Linux/Android для сборки, прошивки и настройки Betaflight. Скачайте{' '}
                      <a href="https://downloads.betaflight.com" target="_top" className="fancy-link no-underline">
                        последний выпуск
                      </a>{' '}
                      или запустите{' '}
                      <a href="https://app.betaflight.com" target="_top" className="fancy-link no-underline">
                        последнюю версию
                      </a>{' '}
                      прямо в браузере.
                    </span>
                  </div>
                </div>
              </IconElementFeature>

              <IconElementFeature title="Прошивка Betaflight" Icon={Cog6ToothIcon}>
                <div className="flex flex-col">
                  <div className="flex flex-row space-x-1 mt-0">
                    <span>
                      Для Betaflight 4.4 и новее приложение Betaflight собирает файл прошивки «в облаке» и прошивает его в ваш полётный контроллер. Для 4.3 и более ранних версий скачайте подходящий{' '}
                      <a href="https://github.com/betaflight/betaflight/releases" className="fancy-link no-underline">
                        {' '}
                        hex-файл для вашего полётного контроллера
                      </a>{' '}
                      и прошейте вручную.
                    </span>
                  </div>
                </div>
              </IconElementFeature>

              <IconElementFeature title="Lua-скрипты для аппаратуры" Icon={Cog6ToothIcon}>
                <div className="flex flex-col">
                  <div className="flex flex-row space-x-1 mt-0">
                    <span>
                      Настраивайте Betaflight со своей аппаратуры с помощью{' '}
                      <a href="https://github.com/betaflight/betaflight-tx-lua-scripts/releases/latest" className="fancy-link no-underline">
                        {' '}
                        Lua-скриптов Betaflight.
                      </a>
                      .
                    </span>
                  </div>
                </div>
              </IconElementFeature>

              <IconElementFeature title="BlackBox Log Viewer" Icon={PresentationChartLineIcon}>
                <div className="flex flex-col">
                  <div className="flex flex-row space-x-1 mt-0">
                    <span>
                      Просматривайте логи полётов, стройте карту полёта и проверяйте отладочные значения с помощью{' '}
                      <a href="https://github.com/betaflight/blackbox-log-viewer/releases" className="fancy-link no-underline">
                        {' '}
                        Betaflight Blackbox Log Viewer
                      </a>{' '}
                      или запустите{' '}
                      <a href="https://blackbox.betaflight.com" target="_top" className="fancy-link no-underline">
                        последнюю версию
                      </a>{' '}
                      прямо в браузере.
                    </span>
                  </div>
                </div>
              </IconElementFeature>
            </div>

            {/* End left column, start right column */}

            <div className="flex flex-col space-y-4">
              <IconElementFeature title="Бета-тестирование (ВНИМАНИЕ)" Icon={ExclamationCircleIcon} description="Попробуйте новые функции и помогите развитию Betaflight, используя ночные сборки:">
                <div className="flex flex-col">
                  <a href="https://downloads.betaflight.com" target="_top" className="fancy-link no-underline">
                    Ночные сборки приложения Betaflight
                  </a>
                  <a href="https://github.com/betaflight/betaflight-tx-lua-scripts-nightlies/releases" className="fancy-link no-underline">
                    Ночные сборки Lua-скриптов для аппаратуры Betaflight
                  </a>
                  <a href="https://github.com/betaflight/blackbox-log-viewer-nightlies/releases" className="fancy-link no-underline">
                    Ночные сборки Blackbox Viewer
                  </a>
                </div>
              </IconElementFeature>

              <IconElementFeature title="Исходный код" Icon={DocumentTextIcon}>
                <div className="flex flex-col">
                  <div className="flex flex-row space-x-1 mt-0">
                    <span>
                      Изучайте и скачивайте исходный код в{' '}
                      <a href="https://github.com/betaflight/" className="fancy-link no-underline">
                        репозитории Betaflight на GitHub
                      </a>
                      .
                    </span>
                  </div>
                </div>
              </IconElementFeature>

              <IconElementFeature title="Документация" Icon={DocumentTextIcon}>
                <div className="flex flex-col">
                  <div className="flex flex-row space-x-1 mt-0">
                    <span>
                      Вики, документация для разработчиков и другие материалы находятся в{' '}
                      <a href="https://github.com/betaflight/betaflight.com" className="fancy-link no-underline">
                        каталоге docs betaflight.com
                      </a>
                      .
                    </span>
                  </div>
                </div>
              </IconElementFeature>
            </div>
          </div>
        </HomepageFeature>

        {/* Start Videos block */}

        <HomepageFeature className="" title="Видео" compact={true}>
          <div className="flex flex-wrap flex-col md:flex-row flex-start space-y-4 md:space-y-0 md:space-x-4">
            <div>
              <AboutCard title="Betaflight 4.3 walkthrough" className="text-primary-600" Icon={PlayIcon}>
                <div>
                  <YouTube videoId="LkBWRiEGKTI" opts={videoSize} />
                </div>
              </AboutCard>
            </div>

            <div>
              <AboutCard title="Betaflight 4.3 for beginners" className="text-primary-600" Icon={PlayIcon}>
                <div>
                  <YouTube videoId="UTFeh-SjH9A" opts={videoSize} />
                </div>
              </AboutCard>
            </div>

            <div>
              <AboutCard title="Betaflight 2025.12 Position Hold" className="text-primary-600" Icon={PlayIcon}>
                <div>
                  <YouTube videoId="Wk2uNRD8kNc" opts={videoSize} />
                </div>
              </AboutCard>
            </div>
          </div>
        </HomepageFeature>

        {/* End Videos block */}
      </div>
    </BetaflightLayout>
  );
}
