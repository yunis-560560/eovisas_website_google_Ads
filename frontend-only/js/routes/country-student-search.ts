import { queryParams, type QueryParams } from './../wayfinder'

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudentSearch
 * @see app/Http/Controllers/Frontend/UniversityController.php:47
 * @route /country/universities/search
 */
export const countryStudentSearch = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryStudentSearch.url(options),
    method: 'post',
})

countryStudentSearch.definition = {
    methods: ['post'],
    url: '\/country\/universities\/search',
}

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudentSearch
 * @see app/Http/Controllers/Frontend/UniversityController.php:47
 * @route /country/universities/search
 */
countryStudentSearch.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return countryStudentSearch.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Frontend\UniversityController::countryStudentSearch
 * @see app/Http/Controllers/Frontend/UniversityController.php:47
 * @route /country/universities/search
 */
countryStudentSearch.post = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: countryStudentSearch.url(options),
    method: 'post',
})

export default countryStudentSearch
