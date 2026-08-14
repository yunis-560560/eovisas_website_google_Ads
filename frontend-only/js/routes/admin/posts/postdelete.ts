import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\PostController::postdelete
 * @see app/Http/Controllers/Backend/PostController.php:119
 * @route /admin/posts/delete/{uuid?}
 */
export const postdelete = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: postdelete.url(args, options),
    method: 'delete',
})

postdelete.definition = {
    methods: ['delete'],
    url: '\/admin\/posts\/delete\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\PostController::postdelete
 * @see app/Http/Controllers/Backend/PostController.php:119
 * @route /admin/posts/delete/{uuid?}
 */
postdelete.url = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    if (Array.isArray(args)) {
        args = {
            uuid: args[0],
        }
    }

    validateParameters(args, [
        "uuid",
   ])

    const parsedArgs = {
        uuid: args?.uuid,
    }

    return postdelete.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\PostController::postdelete
 * @see app/Http/Controllers/Backend/PostController.php:119
 * @route /admin/posts/delete/{uuid?}
 */
postdelete.delete = (args?: { uuid?: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'delete',
} => ({
    url: postdelete.url(args, options),
    method: 'delete',
})

export default postdelete
