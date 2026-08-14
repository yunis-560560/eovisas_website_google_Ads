import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\UniversityController::index
 * @see app/Http/Controllers/Frontend/UniversityController.php:12
 * @route '/country/{slug}/student'
 */
export const index = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/country/{slug}/student',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\UniversityController::index
 * @see app/Http/Controllers/Frontend/UniversityController.php:12
 * @route '/country/{slug}/student'
 */
index.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return index.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\UniversityController::index
 * @see app/Http/Controllers/Frontend/UniversityController.php:12
 * @route '/country/{slug}/student'
 */
index.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\UniversityController::index
 * @see app/Http/Controllers/Frontend/UniversityController.php:12
 * @route '/country/{slug}/student'
 */
index.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\UniversityController::universitysingle
 * @see app/Http/Controllers/Frontend/UniversityController.php:35
 * @route '/country/{slug}/{university}'
 */
export const universitysingle = (args: { slug: string | number, university: string | number } | [slug: string | number, university: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: universitysingle.url(args, options),
    method: 'get',
})

universitysingle.definition = {
    methods: ["get","head"],
    url: '/country/{slug}/{university}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\UniversityController::universitysingle
 * @see app/Http/Controllers/Frontend/UniversityController.php:35
 * @route '/country/{slug}/{university}'
 */
universitysingle.url = (args: { slug: string | number, university: string | number } | [slug: string | number, university: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    slug: args[0],
                    university: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        slug: args.slug,
                                university: args.university,
                }

    return universitysingle.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace('{university}', parsedArgs.university.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\UniversityController::universitysingle
 * @see app/Http/Controllers/Frontend/UniversityController.php:35
 * @route '/country/{slug}/{university}'
 */
universitysingle.get = (args: { slug: string | number, university: string | number } | [slug: string | number, university: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: universitysingle.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\UniversityController::universitysingle
 * @see app/Http/Controllers/Frontend/UniversityController.php:35
 * @route '/country/{slug}/{university}'
 */
universitysingle.head = (args: { slug: string | number, university: string | number } | [slug: string | number, university: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: universitysingle.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\UniversityController::searchUniversities
 * @see app/Http/Controllers/Frontend/UniversityController.php:47
 * @route '/country/universities/search'
 */
export const searchUniversities = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: searchUniversities.url(options),
    method: 'post',
})

searchUniversities.definition = {
    methods: ["post"],
    url: '/country/universities/search',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\UniversityController::searchUniversities
 * @see app/Http/Controllers/Frontend/UniversityController.php:47
 * @route '/country/universities/search'
 */
searchUniversities.url = (options?: RouteQueryOptions) => {
    return searchUniversities.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\UniversityController::searchUniversities
 * @see app/Http/Controllers/Frontend/UniversityController.php:47
 * @route '/country/universities/search'
 */
searchUniversities.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: searchUniversities.url(options),
    method: 'post',
})
const UniversityController = { index, universitysingle, searchUniversities }

export default UniversityController
