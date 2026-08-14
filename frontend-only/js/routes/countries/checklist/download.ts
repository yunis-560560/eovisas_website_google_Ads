import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\CountryController::download
 * @see app/Http/Controllers/Frontend/CountryController.php:87
 * @route /checklists/{entry}/download
 */
export const download = (args: { entry: string | { uuid: string } } | [entry: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: download.url(args, options),
    method: 'get',
})

download.definition = {
    methods: ['get','head'],
    url: '\/checklists\/{entry}\/download',
}

/**
 * @see \App\Http\Controllers\Frontend\CountryController::download
 * @see app/Http/Controllers/Frontend/CountryController.php:87
 * @route /checklists/{entry}/download
 */
download.url = (args: { entry: string | { uuid: string } } | [entry: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { entry: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'uuid' in args) {
        args = { entry: args.uuid }
    }

    if (Array.isArray(args)) {
        args = {
            entry: args[0],
        }
    }

    const parsedArgs = {
        entry: typeof args.entry === 'object'
            ? args.entry.uuid
            : args.entry,
    }

    return download.definition.url
            .replace('{entry}', parsedArgs.entry.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\CountryController::download
 * @see app/Http/Controllers/Frontend/CountryController.php:87
 * @route /checklists/{entry}/download
 */
download.get = (args: { entry: string | { uuid: string } } | [entry: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: download.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\CountryController::download
 * @see app/Http/Controllers/Frontend/CountryController.php:87
 * @route /checklists/{entry}/download
 */
download.head = (args: { entry: string | { uuid: string } } | [entry: string | { uuid: string }] | string | { uuid: string }, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: download.url(args, options),
    method: 'head',
})

export default download
