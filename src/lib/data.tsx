import Image from 'next/image';
import Link from 'next/link';
import CheckIcon from '@/components/icons/CheckIcon';
import FacebookIcon from '@/components/icons/FacebookIcon';
import TwitterIcon from '@/components/icons/TwitterIcon';
import InstagramIcon from '@/components/icons/InstagramIcon';

export const blogs = [
  {
    id: 1,
    author: 'Jon Doe',
    date: '2023-08-21',
    title: 'topTrends2023',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec hendrerit hendrerit ex.',
    button: 'readMore',
    image: '/assets/blog-1.jpg',
  },
  {
    id: 2,
    author: 'Jon Doe',
    date: '2021-08-21',
    title: 'topTrends2023',
    description:
      'Nullam nec fringilla erat, ac dapibus nunc. Integer semper ipsum in fermentum aliquam. ',
    button: 'readMore',
    image: '/assets/blog-2.jpg',
  },
  {
    id: 3,
    author: 'Jon Doe',
    date: '2023-08-21',
    title: 'topTrends2023',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec hendrerit hendrerit ex.',
    button: 'readMore',
    image: '/assets/blog-3.jpg',
  },
];

export const discountData = (t: (key: string) => string, locale: string) => [
  {
    label: t('headphonesLabel'),
    content: (
      <div className="Tabs__inner">
        <div className="Tabs__main">
          <h3 className="Tabs__title">{t('headphonesTitle')}</h3>
          <div className="Tabs__subtitle subtitle">
            {t('headphonesSubTitle')}
          </div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget
            feugiat habitasse nec, bibendum condimentum.
          </p>
          <ul>
            <li>
              <CheckIcon />
              {t('feature2')}
            </li>
            <li>
              <CheckIcon />
              {t('feature1')}
              Simple neutral colours.
            </li>
            <li>
              <CheckIcon />
              {t('feature4')}
            </li>
            <li>
              <CheckIcon />
              {t('feature3')}
            </li>
          </ul>
          <Link className="btn" href={`/${locale}/products`}>
            {t('discountButton')}
          </Link>
        </div>
        <div className="Tabs__image">
          <Image
            width={450}
            height={500}
            src="/assets/headphones.png"
            alt="Headphones"
          />
        </div>
      </div>
    ),
  },
  {
    label: t('laptopLabel'),
    content: (
      <div className="Tabs__inner">
        <div className="Tabs__main">
          <h3 className="Tabs__title">{t('laptopTitle')}</h3>
          <div className="Tabs__subtitle subtitle">{t('laptopSubTitle')}</div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget
            feugiat habitasse nec, bibendum condimentum.
          </p>
          <ul>
            <li>
              <CheckIcon />
              {t('feature1')}
            </li>
            <li>
              <CheckIcon />
              {t('feature2')}
            </li>
            <li>
              <CheckIcon />
              {t('feature3')}
            </li>
            <li>
              <CheckIcon />
              {t('feature4')}
            </li>
          </ul>
          <Link className="btn" href={`/${locale}/products`}>
            {t('discountButton')}
          </Link>
        </div>
        <div className="Tabs__image">
          <Image
            width={450}
            height={500}
            src="/assets/laptop.png"
            alt="Laptop"
          />
        </div>
      </div>
    ),
  },
  {
    label: t('otherLabel'),
    content: (
      <div className="Tabs__inner">
        <div className="Tabs__main">
          <h3 className="Tabs__title">{t('otherTitle')}</h3>
          <div className="Tabs__subtitle subtitle">{t('otherSubTitle')}</div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget
            feugiat habitasse nec, bibendum condimentum.
          </p>
          <ul>
            <li>
              <CheckIcon />
              {t('feature4')}
            </li>
            <li>
              <CheckIcon />
              {t('feature2')}
            </li>
            <li>
              <CheckIcon />
              {t('feature1')}
            </li>
            <li>
              <CheckIcon />
              {t('feature3')}
            </li>
          </ul>
          <Link className="btn" href={`/${locale}/products`}>
            {t('discountButton')}
          </Link>
        </div>
        <div className="Tabs__image">
          <Image
            width={450}
            height={500}
            src="/assets/tortuga.png"
            alt="Other"
          />
        </div>
      </div>
    ),
  },
];

export const ProductDescription = (t: (key: string) => string) => [
  {
    label: t('Description'),
    content: (
      <>
        <div className="Tabs__subtitle subtitle">Varius tempor.</div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac quam
          dolor. In dignissim lectus sed nisl tempor, ac porttitor libero
          consectetur. Pellentesque diam dolor, tincidunt nec ante congue,
          tincidunt facilisis tortor. Mauris vitae massa molestie, sagittis
          ligula vel, egestas massa. Phasellus quis sodales augue. Donec nec
          ultricies diam. Integer feugiat odio ut dictum viverra. Donec vehicula
          nisi placerat cursus mollis. Nunc aliquam tempor justo, ut sagittis
          nisi. Mauris ullamcorper quis nisl sed dictum. Maecenas quam risus,
          congue quis accumsan at, imperdiet sed lectus. Aliquam in est purus
        </p>
        <div className="Tabs__subtitle subtitle">{t('MoreDetails')}</div>
        <ul>
          <li>
            <CheckIcon />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac
            quam dolor. In dignissim lectus sed nisl tempor, ac porttitor libero
            consectetur.
          </li>
          <li>
            <CheckIcon />
            Cras ac quam dolor. In dignissim lectus sed nisl tempor, ac
            porttitor libero consectetur. Pellentesque diam dolor, tincidunt nec
            ante.
          </li>
          <li>
            <CheckIcon />
            Pellentesque diam dolor, tincidunt nec ante congue, tincidunt
            facilisis tortor.
          </li>
          <li>
            <CheckIcon />
            Mauris vitae massa molestie, sagittis ligula vel, egestas massa.
            Phasellus quis sodales augue. Donec nec ultricies diam.
          </li>
          <li>
            <CheckIcon />
            Phasellus quis sodales augue. Integer feugiat odio ut dictum
            viverra.
          </li>
        </ul>
      </>
    ),
  },
  {
    label: t('AdditionalInfo'),
    content: (
      <>
        <div className="Tabs__subtitle subtitle">{t('AdditionalInfo')}</div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac quam
          dolor. In dignissim lectus sed nisl tempor, ac porttitor libero
          consectetur. Pellentesque diam dolor, tincidunt nec ante congue,
          tincidunt facilisis tortor. Mauris vitae massa molestie, sagittis
          ligula vel, egestas massa. Phasellus quis sodales augue. Donec nec
          ultricies diam. Integer feugiat odio ut dictum viverra. Donec vehicula
          nisi placerat cursus mollis. Nunc aliquam tempor justo, ut sagittis
          nisi. Mauris ullamcorper quis nisl sed dictum. Maecenas quam risus,
          congue quis accumsan at, imperdiet sed lectus. Aliquam in est purus
        </p>
        <div className="Tabs__subtitle subtitle">{t('MoreDetails')}</div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac quam
          dolor. In dignissim lectus sed nisl tempor, ac porttitor libero
          consectetur. Pellentesque diam dolor, tincidunt nec ante congue,
          tincidunt facilisis tortor. Mauris vitae massa molestie, sagittis
          ligula vel, egestas massa. Phasellus quis sodales augue. Donec nec
          ultricies diam. Integer feugiat odio ut dictum viverra. Donec vehicula
          nisi placerat cursus mollis. Nunc aliquam tempor justo, ut sagittis
          nisi. Mauris ullamcorper quis nisl sed dictum. Maecenas quam risus,
          congue quis accumsan at, imperdiet sed lectus. Aliquam in est purus
        </p>
        <ul>
          <li>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odio,
            maxime?
          </li>
          <li>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
            natus voluptatibus temporibus nisi saepe soluta porro reiciendis
            facere explicabo ipsam.
          </li>
          <li>Lorem ipsum dolor sit amet.</li>
          <li>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Culpa
            aliquid pariatur tempora hic voluptate, consectetur quia ab
            accusantium nostrum ipsa voluptatum fuga minima dolore incidunt illo
            officia! Architecto, illo nisi.
          </li>
        </ul>
      </>
    ),
  },
  {
    label: t('Reviews'),
    content: (
      <>
        <div className="Tabs__subtitle subtitle">{t('Reviews')}</div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac quam
          dolor. In dignissim lectus sed nisl tempor, ac porttitor libero
          consectetur. Pellentesque diam dolor, tincidunt nec ante congue,
          tincidunt facilisis tortor. Mauris vitae massa molestie, sagittis
          ligula vel, egestas massa. Phasellus quis sodales augue. Donec nec
          ultricies diam. Integer feugiat odio ut dictum viverra. Donec vehicula
          nisi placerat cursus mollis. Nunc aliquam tempor justo, ut sagittis
          nisi. Mauris ullamcorper quis nisl sed dictum. Maecenas quam risus,
          congue quis accumsan at, imperdiet sed lectus. Aliquam in est purus
        </p>
        <div className="Tabs__subtitle subtitle">{t('MoreDetails')}</div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac quam
          dolor. In dignissim lectus sed nisl tempor, ac porttitor libero
          consectetur. Pellentesque diam dolor, tincidunt nec ante congue,
          tincidunt facilisis tortor. Mauris vitae massa molestie, sagittis
          ligula vel, egestas massa. Phasellus quis sodales augue. Donec nec
          ultricies diam. Integer feugiat odio ut dictum viverra. Donec vehicula
          nisi placerat cursus mollis. Nunc aliquam tempor justo, ut sagittis
          nisi. Mauris ullamcorper quis nisl sed dictum. Maecenas quam risus,
          congue quis accumsan at, imperdiet sed lectus. Aliquam in est purus
        </p>
      </>
    ),
  },
  {
    label: t('Video'),
    content: (
      <>
        <div className="Tabs__subtitle subtitle">{t('Video')}</div>
        <div className="h-96">
          <iframe
            src="https://www.youtube.com/embed/C4sAzkqrRQ0"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </>
    ),
  },
];

export const footerData = [
  {
    id: 1,
    title: 'categories',
    links: [
      { href: '#', text: 'laptops' },
      { href: '#', text: 'cameras' },
      { href: '#', text: 'phones' },
      { href: '#', text: 'games' },
      { href: '#', text: 'headphones' },
    ],
  },
  {
    id: 2,
    title: 'customerCare',
    links: [
      { href: '#', text: 'myAccount' },
      { href: '#', text: 'discount' },
      { href: '#', text: 'returns' },
      { href: '#', text: 'ordersHistory' },
      { href: '#', text: 'orderTracking' },
    ],
  },
  {
    id: 3,
    title: 'pages',
    links: [
      { href: '#', text: 'blog' },
      { href: '#', text: 'shop' },
      { href: '#', text: 'category' },
      { href: '#', text: 'prebuiltPages' },
      { href: '#', text: 'elements' },
    ],
  },
];

export const footerSocials = [
  {
    href: 'https://facebook.com',
    icon: FacebookIcon,
    label: 'Facebook',
  },
  {
    href: 'https://twitter.com',
    icon: TwitterIcon,
    label: 'Twitter',
  },
  {
    href: 'https://instagram.com',
    icon: InstagramIcon,
    label: 'Instagram',
  },
];
