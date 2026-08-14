import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\BlogController::single
 * @see app/Http/Controllers/Frontend/BlogController.php:69
 * @route /blog/{slug}
 */
export const single = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: single.url(args, options),
    method: 'get',
})

single.definition = {
    methods: ['get','head'],
    url: '\/blog\/{slug}',
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::single
 * @see app/Http/Controllers/Frontend/BlogController.php:69
 * @route /blog/{slug}
 */
single.url = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    const parsedArgs = {
        slug: args.slug,
    }

    return single.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::single
 * @see app/Http/Controllers/Frontend/BlogController.php:69
 * @route /blog/{slug}
 */
single.get = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: single.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\BlogController::single
 * @see app/Http/Controllers/Frontend/BlogController.php:69
 * @route /blog/{slug}
 */
single.head = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: single.url(args, options),
    method: 'head',
})

export default single
