const Unauthorized = require('./unautherized');
const BadRequest = require('./bad-request');
const CustomAPIError = require('./custom-error');

module.exports = {
    Unauthorized,
    BadRequest,
    CustomAPIError
};  