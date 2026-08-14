import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditTestimonial
 * @see app/Http/Controllers/Backend/CountryController.php:368
 * @route /admin/country/{id}/testimonial
 */
export const countryEditTestimonial = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditTestimonial.url(args, options),
    method: 'post',
})

countryEditTestimonial.definition = {
    methods: ['post'],
    url: '\/admin\/country\/{id}\/testimonial',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditTestimonial
 * @see app/Http/Controllers/Backend/CountryController.php:368
 * @route /admin/country/{id}/testimonial
 */
countryEditTestimonial.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    const parsedArgs = {
        id: args.id,
    }

    return countryEditTestimonial.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditTestimonial
 * @see app/Http/Controllers/Backend/CountryController.php:368
 * @route /admin/country/{id}/testimonial
 */
countryEditTestimonial.post = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditTestimonial.url(args, options),
    method: 'post',
})

export default countryEditTestimonial
