import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditHero
 * @see app/Http/Controllers/Backend/CountryController.php:256
 * @route /admin/country/{id}/hero
 */
export const countryEditHero = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditHero.url(args, options),
    method: 'post',
})

countryEditHero.definition = {
    methods: ['post'],
    url: '\/admin\/country\/{id}\/hero',
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditHero
 * @see app/Http/Controllers/Backend/CountryController.php:256
 * @route /admin/country/{id}/hero
 */
countryEditHero.url = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return countryEditHero.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CountryController::countryEditHero
 * @see app/Http/Controllers/Backend/CountryController.php:256
 * @route /admin/country/{id}/hero
 */
countryEditHero.post = (args: { id: string | number } | [id: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryEditHero.url(args, options),
    method: 'post',
})

export default countryEditHero
