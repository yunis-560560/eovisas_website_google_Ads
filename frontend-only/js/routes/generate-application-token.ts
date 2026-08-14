import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::generateApplicationToken
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:30
 * @route /generate-application-token/{countryuuId}/{visaType}
 */
export const generateApplicationToken = (args: { countryuuId: string | number, visaType: string | number } | [countryuuId: string | number, visaType: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: generateApplicationToken.url(args, options),
    method: 'get',
})

generateApplicationToken.definition = {
    methods: ['get','head'],
    url: '\/generate-application-token\/{countryuuId}\/{visaType}',
}

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::generateApplicationToken
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:30
 * @route /generate-application-token/{countryuuId}/{visaType}
 */
generateApplicationToken.url = (args: { countryuuId: string | number, visaType: string | number } | [countryuuId: string | number, visaType: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (Array.isArray(args)) {
        args = {
            countryuuId: args[0],
            visaType: args[1],
        }
    }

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
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:30
 * @route /generate-application-token/{countryuuId}/{visaType}
 */
generateApplicationToken.get = (args: { countryuuId: string | number, visaType: string | number } | [countryuuId: string | number, visaType: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: generateApplicationToken.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Frontend\ProcessApplicationController::generateApplicationToken
 * @see app/Http/Controllers/Frontend/ProcessApplicationController.php:30
 * @route /generate-application-token/{countryuuId}/{visaType}
 */
generateApplicationToken.head = (args: { countryuuId: string | number, visaType: string | number } | [countryuuId: string | number, visaType: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: generateApplicationToken.url(args, options),
    method: 'head',
})

export default generateApplicationToken
