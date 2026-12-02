import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {writingRoom} from 'sanity-plugin-writing-room'
import {writingRoomTheme} from 'sanity-plugin-writing-room/theme'
import {structureTool} from 'sanity/structure'
import {dataset, projectId, readingSiteUrl} from './src/lib/env'
import {schemaTypes} from './src/schema'

export default defineConfig({
  name: 'default',
  title: 'Calm Editor',

  projectId,
  dataset,

  plugins: [
    structureTool(),
    writingRoom({
      types: ['post', 'page'],
      preview: {
        origin: readingSiteUrl,
        pathname: (slug, type) => (type === 'page' ? `/${slug}` : `/posts/${slug}`),
      },
    }),
    visionTool(),
  ],

  theme: writingRoomTheme,

  schema: {
    types: schemaTypes,
  },
})
