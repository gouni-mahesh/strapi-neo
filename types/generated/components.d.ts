import type { Schema, Struct } from '@strapi/strapi';

export interface LayoutBanner extends Struct.ComponentSchema {
  collectionName: 'components_layout_banners';
  info: {
    displayName: 'Banner';
  };
  attributes: {
    backgroundVideo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    description: Schema.Attribute.Text;
    isVisible: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    link: Schema.Attribute.Component<'shared.link', false>;
  };
}

export interface LayoutBlog extends Struct.ComponentSchema {
  collectionName: 'components_layout_blogs';
  info: {
    displayName: 'blog';
  };
  attributes: {
    blogContent: Schema.Attribute.Blocks;
    blogerName: Schema.Attribute.String;
    blogId: Schema.Attribute.Integer & Schema.Attribute.Unique;
    blogImage: Schema.Attribute.Media<'images'>;
    blogInfo: Schema.Attribute.Text;
    blogText: Schema.Attribute.Text;
    noOfMintRead: Schema.Attribute.Integer;
    publishedDate: Schema.Attribute.Date;
    userBlog: Schema.Attribute.Media<'images'>;
  };
}

export interface LayoutBlogInfo extends Struct.ComponentSchema {
  collectionName: 'components_layout_blog_infos';
  info: {
    displayName: 'blogInfo';
  };
  attributes: {
    blogContent: Schema.Attribute.Blocks;
    blogInfoId: Schema.Attribute.Integer & Schema.Attribute.Unique;
  };
}

export interface LayoutContactUs extends Struct.ComponentSchema {
  collectionName: 'components_layout_contactuses';
  info: {
    displayName: 'ContactUs';
  };
  attributes: {
    ADDRESS: Schema.Attribute.Text;
    ALTERNATIVEMOBILE: Schema.Attribute.BigInteger;
    EMAILADDRESS: Schema.Attribute.Email;
    MOBILE: Schema.Attribute.BigInteger;
  };
}

export interface LayoutFoot extends Struct.ComponentSchema {
  collectionName: 'components_layout_feet';
  info: {
    displayName: 'Foot';
  };
  attributes: {
    AddressCompany: Schema.Attribute.Text;
    alternativeMobile: Schema.Attribute.BigInteger;
    CompanyEmail: Schema.Attribute.Email;
    CompanyInfo: Schema.Attribute.Component<'shared.list-of-info', true>;
    DownloadFrom: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    footIcon: Schema.Attribute.Media<'images'>;
    phone: Schema.Attribute.BigInteger;
    servicesInfo: Schema.Attribute.Component<'shared.list-of-info', true>;
    SocialMedia: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {
    copyrights: Schema.Attribute.Text;
    logo: Schema.Attribute.Component<'shared.logo-link', false>;
    navItemInFooter: Schema.Attribute.Component<'shared.link', true>;
    socialLinks: Schema.Attribute.Component<'shared.logo-link', true>;
  };
}

export interface LayoutFooterVaraahi extends Struct.ComponentSchema {
  collectionName: 'components_layout_footer_varaahis';
  info: {
    displayName: 'FooterVaraahi';
  };
  attributes: {
    Address: Schema.Attribute.Text;
    company: Schema.Attribute.Component<'shared.list-of-info', true>;
    download: Schema.Attribute.Media<'images', true>;
    email: Schema.Attribute.Email;
    logofooter: Schema.Attribute.Media<'images'>;
    mobiles: Schema.Attribute.Component<'shared.list-of-info', true>;
    services: Schema.Attribute.Component<'shared.list-of-info', true>;
    socalMedia: Schema.Attribute.Media<'images', true>;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_headers';
  info: {
    displayName: 'Header';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    logo: Schema.Attribute.Component<'shared.logo-link', false>;
    navitems: Schema.Attribute.Component<'shared.link', true>;
  };
}

export interface LayoutHome extends Struct.ComponentSchema {
  collectionName: 'components_layout_homes';
  info: {
    displayName: 'Home';
  };
  attributes: {
    chooseYourDest: Schema.Attribute.Component<'layout.hotel', true>;
    trendingHotel: Schema.Attribute.Component<'shared.trending-hotel', true>;
    vibe: Schema.Attribute.Component<'shared.vibes', true>;
  };
}

export interface LayoutHotel extends Struct.ComponentSchema {
  collectionName: 'components_layout_hotels';
  info: {
    displayName: 'hotel';
  };
  attributes: {
    hotelId: Schema.Attribute.Text;
    hotelName: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images', true>;
  };
}

export interface LayoutService extends Struct.ComponentSchema {
  collectionName: 'components_layout_services';
  info: {
    displayName: 'service';
  };
  attributes: {
    buttonIcon: Schema.Attribute.Media<'images'>;
    buttonName: Schema.Attribute.Text;
    serviceDescription: Schema.Attribute.JSON;
    serviceImage: Schema.Attribute.Media<'images'>;
    serviceName: Schema.Attribute.Text;
  };
}

export interface SharedAboutusVaarahi extends Struct.ComponentSchema {
  collectionName: 'components_shared_aboutus_vaarahis';
  info: {
    displayName: 'aboutusVaarahi';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    key: Schema.Attribute.String;
    title: Schema.Attribute.String;
    value: Schema.Attribute.Blocks;
  };
}

export interface SharedKeyPair extends Struct.ComponentSchema {
  collectionName: 'components_shared_key_pairs';
  info: {
    displayName: 'keyPair';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.Text;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Link';
  };
  attributes: {
    href: Schema.Attribute.String;
    IsButtonLink: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.Text;
    type: Schema.Attribute.Enumeration<['PRIMARY', 'SECONDARY']>;
  };
}

export interface SharedListOfInfo extends Struct.ComponentSchema {
  collectionName: 'components_shared_list_of_infos';
  info: {
    displayName: 'listOfInfo';
  };
  attributes: {
    infoName: Schema.Attribute.Text;
  };
}

export interface SharedLogoLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_logo_links';
  info: {
    displayName: 'Logo Link';
  };
  attributes: {
    href: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.Text;
  };
}

export interface SharedPartner extends Struct.ComponentSchema {
  collectionName: 'components_shared_partners';
  info: {
    displayName: 'partner';
  };
  attributes: {
    value: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedServicesInfo extends Struct.ComponentSchema {
  collectionName: 'components_shared_services_infos';
  info: {
    displayName: 'servicesInfo';
  };
  attributes: {
    description: Schema.Attribute.JSON;
    logo: Schema.Attribute.Component<'shared.key-pair', true>;
    serviceImage: Schema.Attribute.Media<'images'>;
    serviceInfo: Schema.Attribute.Text;
    serviceName: Schema.Attribute.Text;
  };
}

export interface SharedTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_shared_testimonials';
  info: {
    displayName: 'testimonials';
  };
  attributes: {
    description: Schema.Attribute.JSON;
    designation: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.Text;
  };
}

export interface SharedTrendingHotel extends Struct.ComponentSchema {
  collectionName: 'components_shared_trending_hotels';
  info: {
    displayName: 'trendingHotel';
  };
  attributes: {
    HotelId: Schema.Attribute.Text;
    HotelImage: Schema.Attribute.Media<'images'>;
    hotelName: Schema.Attribute.String;
    HotelRating: Schema.Attribute.Integer;
  };
}

export interface SharedVibes extends Struct.ComponentSchema {
  collectionName: 'components_shared_vibes';
  info: {
    displayName: 'vibes';
  };
  attributes: {
    vibeImage: Schema.Attribute.Media<'images'>;
    vibeName: Schema.Attribute.String;
    vibeTitle: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'layout.banner': LayoutBanner;
      'layout.blog': LayoutBlog;
      'layout.blog-info': LayoutBlogInfo;
      'layout.contact-us': LayoutContactUs;
      'layout.foot': LayoutFoot;
      'layout.footer': LayoutFooter;
      'layout.footer-varaahi': LayoutFooterVaraahi;
      'layout.header': LayoutHeader;
      'layout.home': LayoutHome;
      'layout.hotel': LayoutHotel;
      'layout.service': LayoutService;
      'shared.aboutus-vaarahi': SharedAboutusVaarahi;
      'shared.key-pair': SharedKeyPair;
      'shared.link': SharedLink;
      'shared.list-of-info': SharedListOfInfo;
      'shared.logo-link': SharedLogoLink;
      'shared.partner': SharedPartner;
      'shared.services-info': SharedServicesInfo;
      'shared.testimonials': SharedTestimonials;
      'shared.trending-hotel': SharedTrendingHotel;
      'shared.vibes': SharedVibes;
    }
  }
}
