import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditWhyChooseUs
 * @see app/Http/Controllers/Backend/CountryController.php:321
 * @route /admin/country/{id}/why-choose-use
 */
export const countryEditWhyChooseUs = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditWhyChooseUs.url(args, options),
    method: 'post',
})

countryEditWhyChooseUs.definition = {
    methods: ['post'],
    url: '\/admin\/country\/{id}\/why-choose-use',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditWhyChooseUs
 * @see app/Http/Controllers/Backend/CountryController.php:321
 * @route /admin/country/{id}/why-choose-use
 */
countryEditWhyChooseUs.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return countryEditWhyChooseUs.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditWhyChooseUs
 * @see app/Http/Controllers/Backend/CountryController.php:321
 * @route /admin/country/{id}/why-choose-use
 */
countryEditWhyChooseUs.post = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditWhyChooseUs.url(args, options),
    method: 'post',
})

export default countryEditWhyChooseUs
