# Prismic Content Models

This document outlines the required Prismic content models for the website.

## Hero (Single Type)

- **heading**: Title
- **description**: Rich Text
- **popular_searches**: Group
  - **search_term**: Text

## Category (Repeatable Type)

- **name**: Rich Text
- **icon**: Text
- **color**: Color
- **featured_image**: Image
- **parent_category**: Content Relationship
- **category_type**: Select
- **description**: Rich Text
- **popular_posts**: Rich Text
- **eligibility_info**: Rich Text
- **preparation_tips**: Rich Text
- **total_jobs**: Number
- **average_salary**: Text
- **popular_organizations**: Rich Text
- **job_count_by_education**: Rich Text
- **trending_positions**: Rich Text
- **salary_trends**: Rich Text
- **useful_links**: Rich Text
- **recommended_books**: Rich Text
- **exam_pattern_info**: Rich Text
- **meta_title**: Text
- **meta_description**: Text
- **display_order**: Number
- **is_featured**: Boolean
- **is_active**: Boolean
- **show_on_homepage**: Boolean

## Company (Repeatable Type)

- **name**: Title
- **logo**: Image
- **description**: Rich Text

## State (Repeatable Type)

- **name**: Title
- **description**: Rich Text

## Result (Repeatable Type)

- **title**: Title
- **description**: Rich Text
- **date**: Date

## Job (Repeatable Type)

- **title**: Title
- **description**: Rich Text
- **company**: Content Relationship (to Company)
- **category**: Content Relationship (to Category)
- **state**: Content Relationship (to State)

## Admit (Repeatable Type)

- **title**: Title
- **description**: Rich Text
- **date**: Date
