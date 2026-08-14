import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\BlogController::category
 * @see app/Http/Controllers/Frontend/BlogController.php:40
 * @route /blogs/category/{slug}
 */
export const category = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: category.url(args, options),
    method: 'get',
})

category.definition = {
    methods: ['get','head'],
    url: '\/blogs\/category\/{slug}',
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::category
 * @see app/Http/Controllers/Frontend/BlogController.php:40
 * @route /blogs/category/{slug}
 */
category.url = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return category.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\BlogController::category
 * @see app/Http/Controllers/Frontend/BlogController.php:40
 * @route /blogs/category/{slug}
 */
category.get = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: category.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\BlogController::category
 * @see app/Http/Controllers/Frontend/BlogController.php:40
 * @route /blogs/category/{slug}
 */
category.head = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: category.url(args, options),
    method: 'head',
})

export default category
