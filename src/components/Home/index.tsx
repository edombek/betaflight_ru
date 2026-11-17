import React from 'react';
import { CameraIcon, CodeBracketIcon, CpuChipIcon, ShieldCheckIcon, UsersIcon } from '@heroicons/react/24/solid';
import JetIcon from '@site/src/icons/jet.icon.svg';
import BetaflightLayout from '../Layout';
import HomepageFeature from '../HomepageFeature';
import FancyAboutCard from '../FancyAboutCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPatreon, faPaypal } from '@fortawesome/free-brands-svg-icons';
import Button from '../Button';
import TeamFeature from '../Team';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import SponsorBanner from '../Sponsors/SponsorBanner';
import RecentPosts from '../RecentPosts';
import { BlogProps } from '@site/src/types';

export default function Home({ recentPosts }: BlogProps) {
  function onClickDonate(service: string) {
    switch (service) {
      case 'paypal':
        return () => window.open('https://paypal.me/betaflight', '_blank', 'noopener');
      case 'patreon':
        return () => window.open('https://patreon.com/betaflight', '_blank', 'noopener');
      default:
        break;
    }
  }

  return (
    <BetaflightLayout>
      <div className="flex flex-col items-center m-0 xs:mt-0 sm:mt-2 xl:mt-20">
        <div className="flex flex-col">
          <ThemedImage
            alt="Betaflight"
            className="p-6 h-fit w-fit xl:mr-12"
            sources={{
              light: useBaseUrl('/img/betaflight/logo_light.svg'),
              dark: useBaseUrl('/img/betaflight/logo_dark.svg'),
            }}
          />
        </div>
        <div className="flex flex-col xl:w-4/5 m-4 space-y-4">
          <div className="backdrop-blur-md shadow-xl flex xl:self-start p-4 rounded-2xl bg-neutral-500/10">
            <div className="text-center text-md">
              <h2 className="text-primary-600 font-bold text-2xl md:text-2xl mb-4">Расширяя пределы возможностей БПЛА</h2>
              <p className="text-center xs:text-sm sm:text-lg xl:text-lg">Betaflight — бесплатное программное обеспечение с открытым исходным кодом для управления полётом дронов любого типа.</p>
              <p className="text-center xs:text-sm sm:text-lg xl:text-lg">
                От гонок и фристайла до киносъёмок, дальних полётов, микро-дронов и крыльев — пилоты выбирают Betaflight за производительность, точность, передовые функции, надёжность и выбор
                оборудования.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="m-4 flex flex-col space-y-4">
        <HomepageFeature title="Спонсоры" blur={true}>
          <SponsorBanner />
        </HomepageFeature>
        <HomepageFeature title="Последние новости" compact={true}>
          <RecentPosts recentPosts={recentPosts} />
        </HomepageFeature>
        <HomepageFeature title="О проекте" compact={true}>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6 w-full">
            <FancyAboutCard title="Оборудование" className="text-primary-600" Icon={CpuChipIcon}>
              <p className="text-justify">
                Betaflight работает на полётных контроллерах множества производителей, и{' '}
                <a className="fancy-link no-underline" href="/docs/wiki/getting-started/hardware-support">
                  каждый производитель поддерживает собственное оборудование
                </a>
                . Платы, которые проверила команда разработки и производитель которых обязался их поддерживать, получают отметку Betaflight Supported, а{' '}
                <a className="fancy-link no-underline" href="/docs/sponsors/partners">
                  Betaflight Partner
                </a>{' '}
                program works directly with manufacturers on their designs.
              </p>
            </FancyAboutCard>

            <FancyAboutCard title="Сообщество" className="text-primary-600" Icon={UsersIcon}>
              <p className="text-justify">
                Сообщество пользователей активное и отзывчивое — здесь можно спросить о сборке и настройке. В группе на Facebook более 30 000 участников и растёт{' '}
                <a className="fancy-link no-underline" href="https://discord.betaflight.com/invite">
                  Discord server
                </a>
                . Кроме того, на YouTube есть немало обучающих материалов, созданных сторонними авторами.
              </p>
            </FancyAboutCard>

            <FancyAboutCard title="Открытый исходный код" className="text-primary-600" Icon={CodeBracketIcon}>
              <p className="text-justify">
                Betaflight — проект с открытым исходным кодом: вы можете изучить исходный код и внести вклад в проект на{' '}
                <a className="fancy-link no-underline" href="https://github.com/betaflight/betaflight">
                  GitHub
                </a>
                . Команда использует строгую систему ревью, чтобы поддерживать чистоту кода, и мы всегда рады талантливым участникам.
              </p>
            </FancyAboutCard>
            <FancyAboutCard className="text-primary-600" title="OSD" Icon={CameraIcon}>
              <p className="text-justify">
                С помощью экранного дисплея Betaflight можно перетаскиванием разместить ключевые полётные показатели в видеопотоке FPV. Так выводятся данные о батарее, скорости, высоте и направлении
                на дом.
              </p>
            </FancyAboutCard>
            <FancyAboutCard className="text-primary-600" title="Функции безопасности" Icon={ShieldCheckIcon}>
              <p className="text-justify">
                Предупреждения и блокировка армирования при неправильной настройке, а также механизмы дизармирования встроены, чтобы избежать аварий. Предусмотрен комплексный фейлсейф для помощи при
                проблемах в полёте.
              </p>
            </FancyAboutCard>
            <FancyAboutCard className="text-primary-600" title="Динамика полёта" Icon={JetIcon}>
              <p className="text-justify">
                Betaflight создавался для передовой производительности в полёте. Это достигается за счёт оптимизации реакции на возмущения, точности отслеживания стиков и обработки цифровых сигналов.
              </p>
            </FancyAboutCard>
          </div>
        </HomepageFeature>
        <HomepageFeature title="Команда">
          <TeamFeature></TeamFeature>
        </HomepageFeature>
        <HomepageFeature title="Пожертвования">
          <div className="flex flex-col xl:flex-row space-x-4 justify-center items-center gap-4">
            <div className="space-y-4">
              <div className="float-right">
                <p className="text-md text-center">
                  Высококвалифицированные разработчики бесплатно тратят своё время на развитие и поддержку проекта. Если вам нравится эта прошивка или вы используете её в профессиональной работе, мы
                  будем очень признательны за поддержку. Пожертвования помогают покрывать личные расходы, например на тестовое оборудование, аппаратуру для анализа железа и работу сборочных серверов.
                  <br />
                  <br />
                  Тем, кто жертвует своё время или средства, мы особенно благодарны за вклад.
                </p>
              </div>
            </div>
            <div className="md:flex gap-4 mt-4">
              <div className="md:w-60 w-full text-center rounded-2xl bg-neutral-400/10 p-6 flex flex-col justify-between">
                <h1 className="font-bold text-xl">
                  <FontAwesomeIcon icon={faPaypal} className="text-blue-600 mr-2" />
                  Paypal
                </h1>
                <p className="my-4">Разовое пожертвование без регулярных обязательств.</p>
                <Button onClick={onClickDonate('paypal')}>Пожертвовать</Button>
              </div>
              <div className="mt-4 md:mt-0 md:w-60 w-full text-center rounded-2xl bg-neutral-500/10 p-6 flex flex-col justify-between">
                <h1 className="font-bold text-xl">
                  <FontAwesomeIcon icon={faPatreon} className="text-red-600 mr-2" />
                  Patreon
                </h1>
                <p className="my-4">Ежемесячное регулярное пожертвование для постоянной поддержки проекта.</p>
                <Button onClick={onClickDonate('patreon')}>Пожертвовать</Button>
              </div>
            </div>
          </div>
        </HomepageFeature>
      </div>
    </BetaflightLayout>
  );
}
