import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditHowItWork
 * @see app/Http/Controllers/Backend/CountryController.php:295
 * @route /admin/country/{id}/edit-how-it-work
 */
export const countryEditHowItWork = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditHowItWork.url(args, options),
    method: 'post',
})

countryEditHowItWork.definition = {
    methods: ['post'],
    url: '\/admin\/country\/{id}\/edit-how-it-work',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditHowItWork
 * @see app/Http/Controllers/Backend/CountryController.php:295
 * @route /admin/country/{id}/edit-how-it-work
 */
countryEditHowItWork.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return countryEditHowItWork.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditHowItWork
 * @see app/Http/Controllers/Backend/CountryController.php:295
 * @route /admin/country/{id}/edit-how-it-work
 */
countryEditHowItWork.post = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditHowItWork.url(args, options),
    method: 'post',
})

export default countryEditHowItWork
