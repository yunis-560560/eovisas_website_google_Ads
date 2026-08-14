import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::verify
 * @see app/Http/Controllers/Frontend/NewsletterController.php:38
 * @route /verify-subscriber/{token}
 */
export const verify = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: verify.url(args, options),
    method: 'get',
})

verify.definition = {
    methods: ['get','head'],
    url: '\/verify-subscriber\/{token}',
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::verify
 * @see app/Http/Controllers/Frontend/NewsletterController.php:38
 * @route /verify-subscriber/{token}
 */
verify.url = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    if (Array.isArray(args)) {
        args = {
            token: args[0],
        }
    }

    const parsedArgs = {
        token: args.token,
    }

    return verify.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::verify
 * @see app/Http/Controllers/Frontend/NewsletterController.php:38
 * @route /verify-subscriber/{token}
 */
verify.get = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: verify.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\NewsletterController::verify
 * @see app/Http/Controllers/Frontend/NewsletterController.php:38
 * @route /verify-subscriber/{token}
 */
verify.head = (args: { token: string | number } | [token: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: verify.url(args, options),
    method: 'head',
})

export default verify
