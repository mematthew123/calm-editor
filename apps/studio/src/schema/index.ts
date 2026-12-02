import {writingRoomSchemaTypes} from 'sanity-plugin-writing-room'
import {page} from './page'

/**
 * The plugin's starter types (a `post`, its `body` and the body's blocks), and this Studio's own
 * `page`. To add a type the room can write in, define it here and list it in `writingRoom({types})`
 * in sanity.config.ts.
 */
export const schemaTypes = [...writingRoomSchemaTypes, page]
