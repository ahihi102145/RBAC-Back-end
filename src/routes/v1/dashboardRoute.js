// import { MOCK_ROLE_LEVEL_1 } from '~/models/mockDatabases-level1'
import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { dashboardController } from '~/controllers/dashboardController'
import { authMiddleware } from '~/middlewares/authMiddleware'
// import { rbacMiddleware_level_1 } from '~/middlewares/rbacMiddleware-level-1'
// import { rbacMiddleware_level_2 } from '~/middlewares/rbacMiddleware-level-2'
import { rbacMiddleware_level_3 } from '~/middlewares/rbacMiddleware-level-3'

const Router = express.Router()

Router.route('/access')
  .get(authMiddleware.isAuthorized, dashboardController.access)
// //ví dụ api/message cẩn quyền admin hoặc moderator để truy cập
Router.route('/messages')
  .get(
    authMiddleware.isAuthorized,
    // rbacMiddleware_level_1.isValidPermission([MOCK_ROLE_LEVEL_1.ADMIN, MOCK_ROLE_LEVEL_1.MODERATOR]),
    // rbacMiddleware_level_2.isValidPermission(['read_messages']), //read tương ứng với api get
    rbacMiddleware_level_3.isValidPermission(['read_messages']), //read tương ứng với api get
    (req, res) => {
      res.status(StatusCodes.OK).json({ message: 'API GET: /message access successful' })
    })

Router.route('/admin-tools')
  .get(
    authMiddleware.isAuthorized,
    // rbacMiddleware_level_1.isValidPermission([MOCK_ROLE_LEVEL_1.ADMIN, MOCK_ROLE_LEVEL_1.MODERATOR]),
    // rbacMiddleware_level_2.isValidPermission(['read_admin-tools']), //read tương ứng với api get
     rbacMiddleware_level_3.isValidPermission(['read_admin-tools']), //read tương ứng với api get
    (req, res) => {
      res.status(StatusCodes.OK).json({ message: 'API GET: /admin-tools access successful' })
    })

export const dashboardRoute = Router
