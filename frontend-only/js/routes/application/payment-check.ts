import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::paymentCheck
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:317
 * @route /application/{applicationToken}/payment-check
 */
export const paymentCheck = (args: { applicationToken: string | number } | [applicationToken: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: paymentCheck.url(args, options),
    method: 'post',
})

paymentCheck.definition = {
    methods: ['post'],
    url: '\/application\/{applicationToken}\/payment-check',
}

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::paymentCheck
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:317
 * @route /application/{applicationToken}/payment-check
 */
paymentCheck.url = (args: { applicationToken: string | number } | [applicationToken: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { applicationToken: args }
    }

    if (Array.isArray(args)) {
        args = {
            applicationToken: args[0],
        }
    }

    const parsedArgs = {
        applicationToken: args.applicationToken,
    }

    return paymentCheck.definition.url
            .replace('{applicationToken}', parsedArgs.applicationToken.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::paymentCheck
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:317
 * @route /application/{applicationToken}/payment-check
 */
paymentCheck.post = (args: { applicationToken: string | number } | [applicationToken: string | number] | string | number, options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: paymentCheck.url(args, options),
    method: 'post',
})

export default paymentCheck
