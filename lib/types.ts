export interface HeroDocument {
  heading: string;
  description: string;
  popular_searches: {
    search_term: string;
  }[];
}

export interface Content {
  type: string;
  text: string;
  spans: unknown[];
}

export interface CategoryDocument {
  name: string;
  icon: string | null;
  color: string | null;
  featured_image: {
    dimensions: {
      width: number;
      height: number;
    };
    alt: string | null;
    copyright: string | null;
    url: string;
  } | null;
  parent_category: unknown;
  category_type: string | null;
  description: Content[] | null;
  popular_posts: Content[] | null;
  eligibility_info: Content[] | null;
  preparation_tips: Content[] | null;
  total_jobs: number | null;
  average_salary: string | null;
  popular_organizations: Content[] | null;
  job_count_by_education: Content[] | null;
  trending_positions: Content[] | null;
  salary_trends: Content[] | null;
  useful_links: Content[] | null;
  recommended_books: Content[] | null;
  exam_pattern_info: Content[] | null;
  meta_title: string | null;
  meta_description: string | null;
  display_order: number | null;
  is_featured: boolean | null;
  is_active: boolean | null;
  show_on_homepage: boolean | null;
}

export interface CompanyDocument {
  title: Content[];
  logo: {
    dimensions: {
      width: number;
      height: number;
    };
    alt: string | null;
    copyright: string | null;
    url: string;
  };
}

export interface JobPostDocument {
  title: string;
  posts: number | null;
  salary: string | null;
  location: string | null;
  deadline: string | null;
  badge: string | null;
  badge_color: string | null;
  image: {
    dimensions: {
      width: number;
      height: number;
    };
    alt: string | null;
    copyright: string | null;
    url: string;
  } | null;
  color: string | null;
  company: {
    id: string;
  } | null;
  category: {
    id: string;
  } | null;
  state: {
    id: string;
  } | null;
}
