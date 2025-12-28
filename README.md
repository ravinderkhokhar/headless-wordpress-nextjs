# Headless WordPress with Next.js

A production-ready Headless WordPress website built using **Next.js (App Router)** and **WPGraphQL**.

## 🚀 Tech Stack
- WordPress (Backend CMS)
- WPGraphQL
- Advanced Custom Fields (ACF)
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS

## 🧠 Architecture Overview
WordPress is used only as a **content backend**.  
The frontend is fully decoupled and built in Next.js.

Flow:
URL → Next.js Route → GraphQL Query → WordPress → JSON → UI

## 📄 Features
- Services listing page
- Dynamic service detail pages using slug
- Custom Post Type (Services)
- ACF fields exposed via GraphQL
- Server Components with async data fetching
- SEO-friendly routing

## 📁 Folder Structure
# Headless WordPress with Next.js

A production-ready Headless WordPress website built using **Next.js (App Router)** and **WPGraphQL**.

## 🚀 Tech Stack
- WordPress (Backend CMS)
- WPGraphQL
- Advanced Custom Fields (ACF)
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS

## 🧠 Architecture Overview
WordPress is used only as a **content backend**.  
The frontend is fully decoupled and built in Next.js.

Flow:
URL → Next.js Route → GraphQL Query → WordPress → JSON → UI

## 📄 Features
- Services listing page
- Dynamic service detail pages using slug
- Custom Post Type (Services)
- ACF fields exposed via GraphQL
- Server Components with async data fetching
- SEO-friendly routing

## 📁 Folder Structure
src/
├── app/
│ ├── services/
│ │ ├── page.tsx # Services listing
│ │ └── [slug]/page.tsx # Single service page
│ ├── layout.tsx
│ └── page.tsx
├── lib/
│ ├── graphql.ts
│ └── queries.ts
├── types/
│ └── service.ts


## 🔗 GraphQL
Data is fetched using WPGraphQL with variables for dynamic routing.

Example:
```graphql
query ServiceBySlug($slug: String!) {
  serviceBy(slug: $slug) {
    title
    content
    serviceDetails {
      price
      deliveryTime
    }
  }
}
