import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudent
 * @see app/Http/Controllers/Frontend/UniversityController.php:12
 * @route /country/{slug}/student
 */
export const countryStudent = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: countryStudent.url(args, options),
    method: 'get',
})

countryStudent.definition = {
    methods: ['get','head'],
    url: '\/country\/{slug}\/student',
}

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudent
 * @see app/Http/Controllers/Frontend/UniversityController.php:12
 * @route /country/{slug}/student
 */
countryStudent.url = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return countryStudent.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudent
 * @see app/Http/Controllers/Frontend/UniversityController.php:12
 * @route /country/{slug}/student
 */
countryStudent.get = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: countryStudent.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudent
 * @see app/Http/Controllers/Frontend/UniversityController.php:12
 * @route /country/{slug}/student
 */
countryStudent.head = (args: { slug: string | number } | [slug: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: countryStudent.url(args, options),
    method: 'head',
})

export default countryStudent
