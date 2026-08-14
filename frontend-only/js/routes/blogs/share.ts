import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\BlogController::share
 * @see app/Http/Controllers/Frontend/BlogController.php:103
 * @route /blogs/{uuid}/share
 */
export const share = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: share.url(args, options),
    method: 'post',
})

share.definition = {
    methods: ['post'],
    url: '\/blogs\/{uuid}\/share',
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::share
 * @see app/Http/Controllers/Frontend/BlogController.php:103
 * @route /blogs/{uuid}/share
 */
share.url = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return share.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::share
 * @see app/Http/Controllers/Frontend/BlogController.php:103
 * @route /blogs/{uuid}/share
 */
share.post = (args: { uuid: string | number } | [uuid: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: share.url(args, options),
    method: 'post',
})

export default share
