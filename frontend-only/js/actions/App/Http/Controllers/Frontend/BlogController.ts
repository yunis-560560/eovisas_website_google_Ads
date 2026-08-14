import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\BlogController::index
 * @see app/Http/Controllers/Frontend/BlogController.php:16
 * @route '/blogs'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/blogs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\BlogController::index
 * @see app/Http/Controllers/Frontend/BlogController.php:16
 * @route '/blogs'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\BlogController::index
 * @see app/Http/Controllers/Frontend/BlogController.php:16
 * @route '/blogs'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\BlogController::index
 * @see app/Http/Controllers/Frontend/BlogController.php:16
 * @route '/blogs'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\BlogController::category
 * @see app/Http/Controllers/Frontend/BlogController.php:41
 * @route '/blogs/category/{slug}'
 */
export const category = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: category.url(args, options),
    method: 'get',
})

category.definition = {
    methods: ["get","head"],
    url: '/blogs/category/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\BlogController::category
 * @see app/Http/Controllers/Frontend/BlogController.php:41
 * @route '/blogs/category/{slug}'
 */
category.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    slug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        slug: args.slug,
                }

    return category.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\BlogController::category
 * @see app/Http/Controllers/Frontend/BlogController.php:41
 * @route '/blogs/category/{slug}'
 */
category.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: category.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\BlogController::category
 * @see app/Http/Controllers/Frontend/BlogController.php:41
 * @route '/blogs/category/{slug}'
 */
category.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: category.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\BlogController::show
 * @see app/Http/Controllers/Frontend/BlogController.php:71
 * @route '/blog/{slug}'
 */
export const show = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/blog/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\BlogController::show
 * @see app/Http/Controllers/Frontend/BlogController.php:71
 * @route '/blog/{slug}'
 */
show.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    slug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        slug: args.slug,
                }

    return show.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\BlogController::show
 * @see app/Http/Controllers/Frontend/BlogController.php:71
 * @route '/blog/{slug}'
 */
show.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\BlogController::show
 * @see app/Http/Controllers/Frontend/BlogController.php:71
 * @route '/blog/{slug}'
 */
show.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\BlogController::store
 * @see app/Http/Controllers/Frontend/BlogController.php:90
 * @route '/contact-us'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/contact-us',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\BlogController::store
 * @see app/Http/Controllers/Frontend/BlogController.php:90
 * @route '/contact-us'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\BlogController::store
 * @see app/Http/Controllers/Frontend/BlogController.php:90
 * @route '/contact-us'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\BlogController::incrementShare
 * @see app/Http/Controllers/Frontend/BlogController.php:105
 * @route '/blogs/{uuid}/share'
 */
export const incrementShare = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: incrementShare.url(args, options),
    method: 'post',
})

incrementShare.definition = {
    methods: ["post"],
    url: '/blogs/{uuid}/share',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\BlogController::incrementShare
 * @see app/Http/Controllers/Frontend/BlogController.php:105
 * @route '/blogs/{uuid}/share'
 */
incrementShare.url = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        uuid: args.uuid,
                }

    return incrementShare.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\BlogController::incrementShare
 * @see app/Http/Controllers/Frontend/BlogController.php:105
 * @route '/blogs/{uuid}/share'
 */
incrementShare.post = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: incrementShare.url(args, options),
    method: 'post',
})
const BlogController = { index, category, show, store, incrementShare }

export default BlogController
