export function notFoundHandler(req, res) {
    res.status(404).json({
        error: {
            message: 'Not found'
        }
    })
}

export function globalErrorHandler(err, req, res, next) {
    console.error('Error', err)

    const status = err.status || 500

    res.status(status).json({
        error: {
            message: err.message || 'Server error'
        }
    })
}