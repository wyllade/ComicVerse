import { defineType, defineField } from "sanity";

export default defineType({
  name: "series",
  title: "Series",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "cover",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "banner",
      title: "Banner Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "blockContent",
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Manga", value: "manga" },
          { title: "Manhwa", value: "manhwa" },
          { title: "Manhua", value: "manhua" },
          { title: "Webtoon", value: "webtoon" },
          { title: "Comic", value: "comic" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Ongoing", value: "ongoing" },
          { title: "Completed", value: "completed" },
          { title: "Hiatus", value: "hiatus" },
          { title: "Cancelled", value: "cancelled" },
        ],
      },
    }),
    defineField({
      name: "genres",
      title: "Genres",
      type: "array",
      of: [{ type: "reference", to: [{ type: "genre" }] }],
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "reference", to: [{ type: "tag" }] }],
    }),
    defineField({
      name: "authors",
      title: "Authors",
      type: "array",
      of: [{ type: "reference", to: [{ type: "author" }] }],
    }),
    defineField({
      name: "artists",
      title: "Artists",
      type: "array",
      of: [{ type: "reference", to: [{ type: "author" }] }],
    }),
    defineField({
      name: "publisher",
      title: "Publisher",
      type: "reference",
      to: [{ type: "publisher" }],
    }),
    defineField({
      name: "year",
      title: "Release Year",
      type: "number",
    }),
    defineField({
      name: "rating",
      title: "Average Rating",
      type: "number",
      readOnly: true,
    }),
    defineField({
      name: "views",
      title: "Views",
      type: "number",
      readOnly: true,
    }),
    defineField({
      name: "popularity",
      title: "Popularity Score",
      type: "number",
      readOnly: true,
    }),
    defineField({
      name: "characters",
      title: "Characters",
      type: "array",
      of: [{ type: "reference", to: [{ type: "character" }] }],
    }),
    defineField({
      name: "powerSystems",
      title: "Power Systems",
      type: "array",
      of: [{ type: "reference", to: [{ type: "powerSystem" }] }],
    }),
    defineField({
      name: "arcs",
      title: "Story Arcs",
      type: "array",
      of: [{ type: "reference", to: [{ type: "arc" }] }],
    }),
    defineField({
      name: "organizations",
      title: "Organizations",
      type: "array",
      of: [{ type: "reference", to: [{ type: "organization" }] }],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      fields: [
        { name: "metaTitle", title: "Meta Title", type: "string" },
        { name: "metaDescription", title: "Meta Description", type: "text" },
        { name: "keywords", title: "Keywords", type: "array", of: [{ type: "string" }] },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "type",
      media: "cover",
    },
  },
});
