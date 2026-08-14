import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::generateApplicationToken
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:33
 * @route '/generate-application-token/{countryuuId}/{visaType}'
 */
export const generateApplicationToken = (args: { countryuuId: string | number, visaType: string | number } | [countryuuId: string | number, visaType: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: generateApplicationToken.url(args, options),
    method: 'get',
})

generateApplicationToken.definition = {
    methods: ["get","head"],
    url: '/generate-application-token/{countryuuId}/{visaType}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::generateApplicationToken
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:33
 * @route '/generate-application-token/{countryuuId}/{visaType}'
 */
generateApplicationToken.url = (args: { countryuuId: string | number, visaType: string | number } | [countryuuId: string | number, visaType: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    countryuuId: args[0],
                    visaType: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        countryuuId: args.countryuuId,
                                visaType: args.visaType,
                }

    return generateApplicationToken.definition.url
            .replace('{countryuuId}', parsedArgs.countryuuId.toString())
            .replace('{visaType}', parsedArgs.visaType.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::generateApplicationToken
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:33
 * @route '/generate-application-token/{countryuuId}/{visaType}'
 */
generateApplicationToken.get = (args: { countryuuId: string | number, visaType: string | number } | [countryuuId: string | number, visaType: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: generateApplicationToken.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::generateApplicationToken
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:33
 * @route '/generate-application-token/{countryuuId}/{visaType}'
 */
generateApplicationToken.head = (args: { countryuuId: string | number, visaType: string | number } | [countryuuId: string | number, visaType: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: generateApplicationToken.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::showApplicationForm
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:175
 * @route '/application/{applicationToken}'
 */
export const showApplicationForm = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showApplicationForm.url(args, options),
    method: 'get',
})

showApplicationForm.definition = {
    methods: ["get","head"],
    url: '/application/{applicationToken}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::showApplicationForm
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:175
 * @route '/application/{applicationToken}'
 */
showApplicationForm.url = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { applicationToken: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    applicationToken: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        applicationToken: args.applicationToken,
                }

    return showApplicationForm.definition.url
            .replace('{applicationToken}', parsedArgs.applicationToken.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::showApplicationForm
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:175
 * @route '/application/{applicationToken}'
 */
showApplicationForm.get = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showApplicationForm.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::showApplicationForm
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:175
 * @route '/application/{applicationToken}'
 */
showApplicationForm.head = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showApplicationForm.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::submitDetails
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:262
 * @route '/application/{applicationToken}'
 */
export const submitDetails = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitDetails.url(args, options),
    method: 'post',
})

submitDetails.definition = {
    methods: ["post"],
    url: '/application/{applicationToken}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::submitDetails
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:262
 * @route '/application/{applicationToken}'
 */
submitDetails.url = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { applicationToken: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    applicationToken: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        applicationToken: args.applicationToken,
                }

    return submitDetails.definition.url
            .replace('{applicationToken}', parsedArgs.applicationToken.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::submitDetails
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:262
 * @route '/application/{applicationToken}'
 */
submitDetails.post = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitDetails.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::checkPayment
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:609
 * @route '/application/{applicationToken}/payment-check'
 */
export const checkPayment = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkPayment.url(args, options),
    method: 'post',
})

checkPayment.definition = {
    methods: ["post"],
    url: '/application/{applicationToken}/payment-check',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::checkPayment
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:609
 * @route '/application/{applicationToken}/payment-check'
 */
checkPayment.url = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { applicationToken: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    applicationToken: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        applicationToken: args.applicationToken,
                }

    return checkPayment.definition.url
            .replace('{applicationToken}', parsedArgs.applicationToken.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::checkPayment
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:609
 * @route '/application/{applicationToken}/payment-check'
 */
checkPayment.post = (args: { applicationToken: string | number } | [applicationToken: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkPayment.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::createGroupOrder
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:744
 * @route '/create-group-order'
 */
export const createGroupOrder = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createGroupOrder.url(options),
    method: 'post',
})

createGroupOrder.definition = {
    methods: ["post"],
    url: '/create-group-order',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::createGroupOrder
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:744
 * @route '/create-group-order'
 */
createGroupOrder.url = (options?: RouteQueryOptions) => {
    return createGroupOrder.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\ProcessApplicationController::createGroupOrder
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:744
 * @route '/create-group-order'
 */
createGroupOrder.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createGroupOrder.url(options),
    method: 'post',
})
const ProcessApplicationController = { generateApplicationToken, showApplicationForm, submitDetails, checkPayment, createGroupOrder }

export default ProcessApplicationController
