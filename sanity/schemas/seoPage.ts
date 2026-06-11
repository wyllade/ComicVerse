import { defineType, defineField } from "sanity";

export default defineType({
  name: "seoPage",
  title: "SEO Page",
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
      name: "content",
      title: "Content",
      type: "blockContent",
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
    defineField({
      name: "relatedSeries",
      title: "Related Series",
      type: "array",
      of: [{ type: "reference", to: [{ type: "series" }] }],
    }),
  ],
  preview: {
    select: {
      title: "title",
    },
  },
});
