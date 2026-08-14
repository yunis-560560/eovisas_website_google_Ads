import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudentUniversities
 * @see app/Http/Controllers/Frontend/UniversityController.php:35
 * @route /country/{slug}/{university}
 */
export const countryStudentUniversities = (args: { slug: string | number, university: string | number } | [slug: string | number, university: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: countryStudentUniversities.url(args, options),
    method: 'get',
})

countryStudentUniversities.definition = {
    methods: ['get','head'],
    url: '\/country\/{slug}\/{university}',
}

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudentUniversities
 * @see app/Http/Controllers/Frontend/UniversityController.php:35
 * @route /country/{slug}/{university}
 */
countryStudentUniversities.url = (args: { slug: string | number, university: string | number } | [slug: string | number, university: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (Array.isArray(args)) {
        args = {
            slug: args[0],
            university: args[1],
        }
    }

    const parsedArgs = {
        slug: args.slug,
        university: args.university,
    }

    return countryStudentUniversities.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace('{university}', parsedArgs.university.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudentUniversities
 * @see app/Http/Controllers/Frontend/UniversityController.php:35
 * @route /country/{slug}/{university}
 */
countryStudentUniversities.get = (args: { slug: string | number, university: string | number } | [slug: string | number, university: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: countryStudentUniversities.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudentUniversities
 * @see app/Http/Controllers/Frontend/UniversityController.php:35
 * @route /country/{slug}/{university}
 */
countryStudentUniversities.head = (args: { slug: string | number, university: string | number } | [slug: string | number, university: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: countryStudentUniversities.url(args, options),
    method: 'head',
})

export default countryStudentUniversities
