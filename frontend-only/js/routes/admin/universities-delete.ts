import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UniversityController::universitiesDelete
 * @see app/Http/Controllers/Backend/UniversityController.php:196
 * @route /admin/universities/delete/{uuid}
 */
export const universitiesDelete = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: universitiesDelete.url(args, options),
    method: 'delete',
})

universitiesDelete.definition = {
    methods: ['delete'],
    url: '\/admin\/universities\/delete\/{uuid}',
}

/**
 * @see \App\Http\Controllers\Backend\UniversityController::universitiesDelete
 * @see app/Http/Controllers/Backend/UniversityController.php:196
 * @route /admin/universities/delete/{uuid}
 */
universitiesDelete.url = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    if (Array.isArray(args)) {
        args = {
            uuid: args[0],
        }
    }

    const parsedArgs = {
        uuid: args.uuid,
    }

    return universitiesDelete.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\UniversityController::universitiesDelete
 * @see app/Http/Controllers/Backend/UniversityController.php:196
 * @route /admin/universities/delete/{uuid}
 */
universitiesDelete.delete = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: universitiesDelete.url(args, options),
    method: 'delete',
})

export default universitiesDelete
