import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorizeRoles } from "../../middleware/authorizeRoles.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { successResponse } from "../../utils/apiResponse.js";
import { adminUsersService } from "./adminUsers.service.js";
import { roleAssignmentsService } from "./roleAssignments.service.js";

export const adminUsersRoutes = Router();
adminUsersRoutes.use(authenticate, authorizeRoles("admin"));
adminUsersRoutes.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
adminUsersRoutes.get(
  "/",
  asyncHandler(async (req, res) => {
    successResponse(
      res,
      "Registered users retrieved",
      await adminUsersService.list(req.query, req.currentUser),
    );
  }),
);
adminUsersRoutes.get(
  "/:id",
  asyncHandler(async (req, res) => {
    successResponse(
      res,
      "Registered user retrieved",
      await adminUsersService.detail(req.params.id, req.currentUser),
    );
  }),
);
adminUsersRoutes.patch(
  "/:id/mentor-status",
  asyncHandler(async (req, res) => {
    successResponse(
      res,
      "Mentor status updated",
      await adminUsersService.setMentorStatus(
        req.params.id,
        req.body,
        req.currentUser,
      ),
    );
  }),
);
adminUsersRoutes.get(
  "/:id/roles",
  asyncHandler(async (req, res) => {
    successResponse(
      res,
      "Roles retrieved",
      await roleAssignmentsService.list(req.params.id, req.currentUser),
    );
  }),
);
adminUsersRoutes.post(
  "/:id/roles",
  asyncHandler(async (req, res) => {
    successResponse(
      res,
      "Role given",
      await roleAssignmentsService.grant(
        req.params.id,
        req.body,
        req.currentUser,
      ),
      201,
    );
  }),
);
adminUsersRoutes.delete(
  "/:id/roles/:assignmentId",
  asyncHandler(async (req, res) => {
    successResponse(
      res,
      "Role taken back",
      await roleAssignmentsService.revoke(
        req.params.id,
        req.params.assignmentId,
        req.currentUser,
      ),
    );
  }),
);
