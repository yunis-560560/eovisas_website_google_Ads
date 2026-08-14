import { queryParams, type QueryParams, validateParameters } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\HomeController::trackApplication
 * @see app/Http/Controllers/Frontend/HomeController.php:32
 * @route /track/{token?}
 */
export const trackApplication = (args?: { token?: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: trackApplication.url(args, options),
    method: 'get',
})

trackApplication.definition = {
    methods: ['get','head'],
    url: '\/track\/{token?}',
}

/**
 * @see \App\Http\Controllers\Frontend\HomeController::trackApplication
 * @see app/Http/Controllers/Frontend/HomeController.php:32
 * @route /track/{token?}
 */
trackApplication.url = (args?: { token?: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    if (Array.isArray(args)) {
        args = {
            token: args[0],
        }
    }

    validateParameters(args, [
        "token",
   ])

    const parsedArgs = {
        token: args?.token,
    }

    return trackApplication.definition.url
            .replace('{token?}', parsedArgs.token?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\HomeController::trackApplication
 * @see app/Http/Controllers/Frontend/HomeController.php:32
 * @route /track/{token?}
 */
trackApplication.get = (args?: { token?: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: trackApplication.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\HomeController::trackApplication
 * @see app/Http/Controllers/Frontend/HomeController.php:32
 * @route /track/{token?}
 */
trackApplication.head = (args?: { token?: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: trackApplication.url(args, options),
    method: 'head',
})

export default trackApplication
