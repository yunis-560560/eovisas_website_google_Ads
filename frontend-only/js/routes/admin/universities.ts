import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\UniversityController::universities
 * @see app/Http/Controllers/Backend/UniversityController.php:27
 * @route /admin/universities
 */
export const universities = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: universities.url(options),
    method: 'get',
})

universities.definition = {
    methods: ['get','head'],
    url: '\/admin\/universities',
}

/**
 * @see \App\Http\Controllers\Backend\UniversityController::universities
 * @see app/Http/Controllers/Backend/UniversityController.php:27
 * @route /admin/universities
 */
universities.url = (options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    return universities.definition.url + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\UniversityController::universities
 * @see app/Http/Controllers/Backend/UniversityController.php:27
 * @route /admin/universities
 */
universities.get = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: universities.url(options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\UniversityController::universities
 * @see app/Http/Controllers/Backend/UniversityController.php:27
 * @route /admin/universities
 */
universities.head = (options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: universities.url(options),
    method: 'head',
})

export default universities
