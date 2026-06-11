import { defineType, defineField } from "sanity";

export default defineType({
  name: "organization",
  title: "Organization",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "series",
      title: "Series",
      type: "array",
      of: [{ type: "reference", to: [{ type: "series" }] }],
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "blockContent",
    }),
    defineField({
      name: "members",
      title: "Members",
      type: "array",
      of: [{ type: "reference", to: [{ type: "character" }] }],
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "series.0.title",
    },
  },
});
