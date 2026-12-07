// Reusable SEO fields fragment — matches the WpSeo interface in seo-utils.ts.
// Only includes fields confirmed supported by the installed Yoast WPGraphQL plugin.
// Twitter-specific fields (twitterTitle, twitterImage, etc.) and schema.raw require
// Yoast SEO Premium + a newer plugin version — add them here when the plugin supports them.
// buildMetadata() already falls back to opengraph values for Twitter cards.
// Use ${SEO_FIELDS} inside any seo { } block.
export const SEO_FIELDS = `
  title
  metaDesc
  metaKeywords
  canonical
  metaRobotsNoindex
  metaRobotsNofollow
  opengraphTitle
  opengraphDescription
  opengraphImage {
    mediaItemUrl
  }
  opengraphUrl
  opengraphType
  opengraphSiteName
  opengraphPublishedTime
  opengraphModifiedTime
`;

export const NEW_QUERY = `
  query GetAllPosts($first: Int, $after: String) {
    posts(first: $first, after: $after) {
      nodes {
        id
        title
        slug
        content
        excerpt
        date
        modified
        author {
          node {
            name
          }
        }
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        categories {
          nodes {
            name
            slug
          }
        }
        tags {
          nodes {
            name
            slug
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GET_PAGE_BY_SLUG = `
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: SLUG) {
      id
      title
      slug
      content
      excerpt
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      seo {
        ${SEO_FIELDS}
      }
    }
  }
`;

export const GET_ALL_PAGES = `
  query GetAllPages($first: Int, $after: String) {
    pages(first: $first, after: $after) {
      nodes {
        id
        title
        slug
        content
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        seo {
          ${SEO_FIELDS}
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GET_ALL_POSTS = `
  query GetAllPosts($first: Int, $after: String) {
    posts(first: $first, after: $after) {
      nodes {
        id
        title
        slug
        content
        excerpt
        date
        modified
        author {
          node {
            name
          }
        }
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        categories {
          nodes {
            name
            slug
          }
        }
        tags {
          nodes {
            name
            slug
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GET_POST_BY_SLUG = `
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      id
      title
      content
      excerpt
      date
      modified
      author {
        node {
          name
        }
      }
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      categories {
        nodes {
          name
          slug
        }
      }
      tags {
        nodes {
          name
          slug
        }
      }
      seo {
        ${SEO_FIELDS}
      }
    }
  }
`;

export const GET_LANDING_PAGE = `
  query NewQuery {
    page(id: "cG9zdDoxMjI=") {
      title
      content
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      ctaButtonsHero {
        primaryCtaLink
        primaryCtaText
        secondaryCtaLink
        secondaryCtaText
      }
      landingPage {
        headerInfo {
          companyLogo {
            node {
              mediaItemUrl
              altText
            }
          }
          contactEmail
          contactPhoneNumber
          fieldGroupName
          serviceArea
          slogan
        }
        formImage {
          node {
            mediaItemUrl
            altText
          }
        }
        heroItems {
          feature1 {
            title1
            description1
          }
          item2 {
            title
            description
          }
        }
        heroFooter {
          feature1 {
            subtitle
            title
          }
          feature2 {
            subtitle
            title
          }
          feature3 {
            subtitle
            title
          }
        }
        aboutUs {
          description
          subtitle
          title
          itemsList {
            item1
            item2
            item3
          }
          aboutUsImage {
            node {
              mediaItemUrl
              altText
            }
          }
        }
        tag
      }
      seo {
        ${SEO_FIELDS}
      }
    }
  }
`;

export const GET_ALL_PROJECTS = `
  query MyQuery3 {
    projects(first: 100) {
      nodes {
        id
        title
        slug
        featuredImage {
          node {
            id
            mediaItemUrl
            altText
          }
        }
        projectFields {
          shortDescription
          tags {
            nodes {
              name
            }
          }
          specifications {
            coverageArea
          }
        }
      }
    }
  }
`;

export const GET_PROJECTS_PAGE = `
  query NewQuery {
    page(id: "cG9zdDoyMzQ=") {
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      seo {
        ${SEO_FIELDS}
      }
      ctaButtonsHero {
        primaryCtaLink
        primaryCtaText
        secondaryCtaLink
        secondaryCtaText
      }
      title
      content
      id
    }
  }
`;

export const GET_ESTIMATE_FORM_MASCOT = `
  query EstimateFormMascot {
    page(id: "cG9zdDoxMjI=") {
      landingPage {
        formImage {
          node {
            mediaItemUrl
            altText
          }
        }
      }
    }
  }
`;

export const GET_BLOG_PAGE = `
  query NewQuery {
    page(id: "cG9zdDoyNDk=") {
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      seo {
        ${SEO_FIELDS}
      }
      ctaButtonsHero {
        primaryCtaLink
        primaryCtaText
        secondaryCtaLink
        secondaryCtaText
      }
      title
      content
    }
  }
`;

export const GET_SERVICES_PAGE = `
  query NewQuery {
    page(id: "cG9zdDoyNDM=") {
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      seo {
        ${SEO_FIELDS}
      }
      ctaButtonsHero {
        primaryCtaLink
        primaryCtaText
        secondaryCtaLink
        secondaryCtaText
      }
      title
      content
    }
  }
`;

export const GET_OWNERS = `
  query NewQuery {
    matt: owner(id: "cG9zdDoyMTc=") {
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      owners {
        email
        fullName
        phoneNumber
        position
      }
      seo {
        metaDesc
        metaKeywords
        metaRobotsNofollow
        metaRobotsNoindex
        opengraphAuthor
        opengraphDescription
        opengraphUrl
      }
      id
    }
    rob: owner(id: "cG9zdDoyMTU=") {
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      owners {
        email
        fullName
        phoneNumber
        position
      }
      seo {
        metaDesc
        metaKeywords
        metaRobotsNofollow
        metaRobotsNoindex
        opengraphAuthor
        opengraphDescription
        opengraphUrl
      }
      id
    }
  }
`;

export const GET_ALL_SERVICES = `
  query GetAllServices {
    services(first: 100) {
      nodes {
        id
        title
        slug
        content
        servicesFields {
          heroSection {
            primaryCatText
            primaryCtaLink
            secondaryCtaLink
            secondaryCtaText
            tags {
              nodes {
                name
              }
            }
            phoneNumber
          }
          smallDescription
          specifications {
            coverageArea
            responseTime
            type
            warranty
          }
        }
        seo {
          ${SEO_FIELDS}
        }
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
`;

export const GET_SERVICE_BY_SLUG = `
  query GetServiceBySlug($slug: ID!) {
    service(id: $slug, idType: SLUG) {
      title
      slug
      seo {
        ${SEO_FIELDS}
      }
      servicesFields {
        specifications {
          coverageArea
          responseTime
          warranty
        }
        heroSection {
          primaryCatText
          primaryCtaLink
          secondaryCtaLink
          secondaryCtaText
          tags {
            nodes {
              name
            }
          }
          phoneNumber
        }
        mainContentSection
      }
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
    }
    services {
      nodes {
        servicesFields {
          heroSection {
            fieldGroupName
          }
          smallDescription
        }
      }
    }
  }
`;

export const GET_PROJECT_BY_SLUG = `
  query GetProjectBySlug($slug: ID!) {
    project(id: $slug, idType: SLUG) {
      id
      title
      slug
      content
      featuredImage {
        node {
          id
          sourceUrl
          altText
        }
      }
      seo {
        ${SEO_FIELDS}
      }
      projectFields {
        fieldGroupName
        heroSection {
          primaryCatText
          primaryCtaLink
        }
        specifications {
          coverageArea
          fieldGroupName
          responseTime
          warranty
        }
        mainContentSection
        image1 {
          node {
            mediaItemUrl
            altText
          }
        }
        image2 {
          node {
            mediaItemUrl
            altText
          }
        }
        image3 {
          node {
            mediaItemUrl
            altText
          }
        }
      }
    }
  }
`;

export const GET_SOCIAL_LINKS = `
  query GetSocialLinks {
    page(id: "cG9zdDoyNTQ=") {
      contactInformation {
        facebookLink
      }
    }
  }
`;

export const GET_PHONE_NUMBER = `
  query GetPhoneNumber {
    page(id: "cG9zdDoxMjI=") {
      landingPage {
        headerInfo {
          contactPhoneNumber
        }
      }
    }
  }
`;

export const GET_HEADER_DATA = `
  query GetHeaderData {
    page(id: "cG9zdDoxMjI=") {
      landingPage {
        headerInfo {
          companyLogo {
            node {
              mediaItemUrl
              altText
            }
          }
          contactEmail
          contactPhoneNumber
          fieldGroupName
          serviceArea
          slogan
        }
      }
    }
  }
`;

export const GET_FOOTER_SERVICES = `
  query GetFooterServices {
    services(first: 6) {
      nodes {
        title
        slug
        servicesFields {
          heroSection {
            primaryCatText
          }
        }
      }
    }
  }
`;

export const GET_CONTACT_PAGE = `
  query GetContactPage {
    page(id: "cG9zdDoyNTQ=") {
      content
      title
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      seo {
        ${SEO_FIELDS}
      }
      contactInformation {
        businessHours
        facebookLink
        extraInfo {
          subtitle
          title
        }
        forwardedTo {
          mattEmail
          robEmail
        }
        googleMapsRating {
          locationLink
          rating
        }
        mattPhoneNumber
        principalEmail
        robPhoneNumber
        location
      }
      slug
    }
  }
`;

export const GET_SERVICE_AREAS = `
  query GetServiceAreas {
    serviceAreas {
      nodes {
        servicesArea {
          location
          introduction
        }
        featuredImage {
          node {
            mediaItemUrl
          }
        }
        slug
        id
      }
    }
  }
`;

export const GET_SERVICE_AREA = `
  query GetServiceArea($id: ID!) {
    serviceArea(id: $id, idType: SLUG) {
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      content
      seo {
        ${SEO_FIELDS}
      }
      servicesArea {
        content
        introduction
        location
        pageTitle
        primaryCtaLink
        primaryCtaText
        secondaryCtaLink
        secondaryCtaText
        introSection {
          title
          subtitle
          introContent
          introImage {
            node {
              mediaItemUrl
            }
          }
        }
        whyCk {
          title
          subtitle
          reason1 {
            title
            subtitle
          }
          reason2 {
            title
            subtitle
          }
          reason3 {
            title
            subtitle
          }
          reason4 {
            title
            subtitle
          }
          reason5 {
            title
            subtitle
          }
          reason6 {
            title
            subtitle
          }
        }
        electricProblems {
          title
          content
          problem1 {
            title
            subtitle
            problemImage {
              node {
                mediaItemUrl
              }
            }
          }
          problem2 {
            title
            subtitle
            problemImage {
              node {
                mediaItemUrl
              }
            }
          }
          problem3 {
            title
            subtitle
            problemImage {
              node {
                mediaItemUrl
              }
            }
          }
          problem4 {
            title
            subtitle
            problemImage {
              node {
                mediaItemUrl
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_TESTIMONIALS = `
  query testimonials {
    testimonials {
      nodes {
        testimonialContent {
          firstName
          lastName
          url
          clientProfileImage {
            node {
              altText
              mediaItemUrl
            }
          }
        }
        title
      }
    }
  }
`;

export const GET_CLIENTS = `
  query GetClients {
    clients {
      nodes {
        title
        data {
          clientUrl
        }
        featuredImage {
          node {
            mediaItemUrl
          }
        }
      }
    }
  }
`;

export const GET_REQUEST_ESTIMATE_PAGE = `
  query GetRequestEstimatePage {
    page(id: "cG9zdDozOTA=") {
      content
      title
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      seo {
        ${SEO_FIELDS}
      }
      requestEstimate {
        step1 {
          description
          title
        }
        step2 {
          description
          title
        }
        step3 {
          subtitle
          title
        }
        step4 {
          subtitle
          title
        }
      }
    }
  }
`;

export const GET_BLOGS = `
  query blogs {
    blogs {
      nodes {
      title
        seo {
          readingTime
          title
        }
        featuredImage {
          node {
            mediaItemUrl
            seo {
              metaDesc
            }
          }
        }
        blogEntry {
          shortDescription
          categories {
            nodes {
              name
            }
          }
        }
        slug
        date
      }
    }
  }
`;

export const GET_BLOG_BY_SLUG = `
  query GetBlogBySlug($slug: ID!) {
    blog(id: $slug, idType: SLUG) {
      content
      featuredImage {
        node {
          mediaItemUrl
        }
      }
      blogEntry {
        authorFirstName
        authorLastName
        categories {
          nodes {
            name
          }
        }
        authorProfileImage {
          node {
            mediaItemUrl
          }
        }
        ctaSection {
          ctaText
          primaryCtaLink
          primaryCtaText
          secondaryCtaLink
          secondaryCtaText
        }
      }
      title
      seo {
        ${SEO_FIELDS}
      }
      date
      slug
    }
  }
`;

// Re-export types from wordpress-types for convenience
export type { 
  BlogPageData, 
  ProjectsPageData,
  ServicesPageData,
  LandingPageData,
  OwnersData,
  TestimonialsData,
  ClientsData,
  BlogsData,
  BlogDetailData
} from './wordpress-types';
