import { defineType, defineField } from "sanity";

export default defineType({
  name: "tag",
  title: "Tag",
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
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Thematic", value: "thematic" },
          { title: "Narrative", value: "narrative" },
          { title: "Trope", value: "trope" },
          { title: "Setting", value: "setting" },
        ],
      },
    }),
  ],
});
