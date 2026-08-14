import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\CountryController::country
 * @see app/Http/Controllers/Frontend/CountryController.php:16
 * @route /country/{slug}
 */
export const country = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: country.url(args, options),
    method: 'get',
})

country.definition = {
    methods: ['get','head'],
    url: '\/country\/{slug}',
}

/**
 * @see \App\Http\Controllers\Frontend\CountryController::country
 * @see app/Http/Controllers/Frontend/CountryController.php:16
 * @route /country/{slug}
 */
country.url = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return country.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\CountryController::country
 * @see app/Http/Controllers/Frontend/CountryController.php:16
 * @route /country/{slug}
 */
country.get = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: country.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\CountryController::country
 * @see app/Http/Controllers/Frontend/CountryController.php:16
 * @route /country/{slug}
 */
country.head = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: country.url(args, options),
    method: 'head',
})

export default country
