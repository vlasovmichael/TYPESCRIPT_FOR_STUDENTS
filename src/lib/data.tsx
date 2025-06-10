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

export const discountData = [
  {
    label: 'Headphones',
    content: (
      <>
        <h3>20% Discount Of All Products</h3>
        <div className="subtitle">Headphones Compact</div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget
          feugiat habitasse nec, bibendum condimentum.
        </p>
        <ul>
          <li>
            <CheckIcon />
            Material expose like metals
          </li>
          <li>
            <CheckIcon />
            Simple neutral colours.
          </li>
          <li>
            <CheckIcon />
            Clear lines and geomatric figures
          </li>
          <li>
            <CheckIcon />
            Material expose like metals
          </li>
        </ul>
        <button className="btn">Shop Now</button>
        <img src="/assets/headphones.png" alt="Headphones" />
      </>
    ),
  },
  {
    label: 'Laptop',
    content: (
      <>
        <h3>30% Discount Of All Products</h3>
        <div className="subtitle">Laptop Tab</div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget
          feugiat habitasse nec, bibendum condimentum.
        </p>
        <ul>
          <li>
            <CheckIcon />
            Simple neutral colours.
          </li>
          <li>
            <CheckIcon />
            Material expose like metals
          </li>
          <li>
            <CheckIcon />
            Clear lines and geomatric figures
          </li>
          <li>
            <CheckIcon />
            Material expose like metals
          </li>
        </ul>
        <button className="btn">Shop Now</button>
        <img src="/assets/laptop.jpg" alt="Laptop" />
      </>
    ),
  },
  {
    label: 'Other',
    content: (
      <>
        <h3>50% Discount Of All Products</h3>
        <div className="subtitle">Other Tab</div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu eget
          feugiat habitasse nec, bibendum condimentum.
        </p>
        <ul>
          <li>
            <CheckIcon />
            Clear lines and geomatric figures
          </li>
          <li>
            <CheckIcon />
            Material expose like metals
          </li>
          <li>
            <CheckIcon />
            Simple neutral colours.
          </li>
          <li>
            <CheckIcon />
            Material expose like metals
          </li>
        </ul>
        <button className="btn">Shop Now</button>
        <img src="/assets/tortuga.png" alt="Other" />
      </>
    ),
  },
];

export const ProductDescription = [
  {
    label: 'Description',
    content: (
      <>
        <div className="subtitle">Varius tempor.</div>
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
        <div className="subtitle">More details</div>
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
    label: 'Additional Info',
    content: (
      <>
        <div className="subtitle">Additional Info</div>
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
        <div className="subtitle">More details</div>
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
    label: 'Reviews',
    content: (
      <>
        <div className="subtitle">Reviews</div>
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
        <div className="subtitle">More details</div>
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
    label: 'Video',
    content: (
      <>
        <div className="subtitle">Video</div>
        <div className="aspect-w-16 aspect-h-9">
          <iframe
            src="https://www.youtube.com/embed/n4OflWszcZ0"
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
