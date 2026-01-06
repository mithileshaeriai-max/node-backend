// class ResponseUtil {
//   static success(res, statusCode, message, data = null) {
//     return res.status(statusCode).json({
//       success: true,
//       message,
//       data,
//     });
//   }

//   static error(res, statusCode, message, errors = null) {
//     return res.status(statusCode).json({
//       success: false,
//       message,
//       errors,
//     });
//   }
// }

// module.exports = ResponseUtil;


class ResponseUtil {
  static success(res, { statusCode = 200, message, data = [] }) {
    return res.status(statusCode).json({
      success: true,
      status: true,
      statusCode,
      message,
      data,
    });
  }

  static error(res, { statusCode = 500, message = "Something went wrong", errors = [] }) {
    return res.status(statusCode).json({
      success: false,
      status: false,
      statusCode,
      message,
      errors,
    });
  }

  static validationError(res, errors = [], message = "Validation failed") {
    return res.status(400).json({
      success: false,
      status: false,
      statusCode: 400,
      message,
      errors,
    });
  }

  static unauthorized(res, message = "Unauthorized") {
    return res.status(401).json({
      success: false,
      status: false,
      statusCode: 401,
      message,
    });
  }
}

module.exports = ResponseUtil;




