import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Shield, Phone, Lock, Mail } from "lucide-react"
import type { AdminData } from "@/types/admin-data"

interface SummaryTabProps {
  adminData: AdminData
}

export function SummaryTab({ adminData }: SummaryTabProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Review Admin Details</h3>
        <p className="text-sm text-gray-600">Please review all information before creating the admin account</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-4 w-4" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Name:</span>
              <span className="font-medium">
                {adminData.firstName} {adminData.lastName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Username:</span>
              <span className="font-medium">{adminData.username}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Email:</span>
              <span className="font-medium">{adminData.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Employee ID:</span>
              <span className="font-medium">{adminData.employeeId}</span>
            </div>
            {adminData.department && (
              <div className="flex justify-between">
                <span className="text-gray-600">Department:</span>
                <span className="font-medium capitalize">{adminData.department.replace("-", " ")}</span>
              </div>
            )}
            {adminData.position && (
              <div className="flex justify-between">
                <span className="text-gray-600">Position:</span>
                <span className="font-medium">{adminData.position}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Permissions & Role
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Role:</span>
              <Badge variant="secondary" className="capitalize">
                {adminData.role?.replace("-", " ")}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Access Level:</span>
              <Badge variant="outline" className="capitalize">
                {adminData.accessLevel?.replace("-", " ")}
              </Badge>
            </div>
            <div className="space-y-1">
              <span className="text-gray-600">Permissions:</span>
              <div className="flex flex-wrap gap-1">
                {adminData.canManageUsers && (
                  <Badge variant="secondary" className="text-xs">
                    Manage Users
                  </Badge>
                )}
                {adminData.canManageInventory && (
                  <Badge variant="secondary" className="text-xs">
                    Manage Inventory
                  </Badge>
                )}
                {adminData.canViewReports && (
                  <Badge variant="secondary" className="text-xs">
                    View Reports
                  </Badge>
                )}
                {adminData.canManageSettings && (
                  <Badge variant="secondary" className="text-xs">
                    Manage Settings
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Phone:</span>
              <span className="font-medium">{adminData.phoneNumber}</span>
            </div>
            {adminData.alternatePhone && (
              <div className="flex justify-between">
                <span className="text-gray-600">Alt Phone:</span>
                <span className="font-medium">{adminData.alternatePhone}</span>
              </div>
            )}
            {adminData.address && (
              <div className="flex justify-between">
                <span className="text-gray-600">Address:</span>
                <span className="font-medium text-right">{adminData.address}</span>
              </div>
            )}
            {(adminData.city || adminData.state || adminData.zipCode) && (
              <div className="flex justify-between">
                <span className="text-gray-600">Location:</span>
                <span className="font-medium">
                  {[adminData.city, adminData.state, adminData.zipCode].filter(Boolean).join(", ")}
                </span>
              </div>
            )}
            {adminData.emergencyContact && (
              <div className="flex justify-between">
                <span className="text-gray-600">Emergency:</span>
                <span className="font-medium">{adminData.emergencyContact}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Lock className="h-4 w-4" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Password:</span>
              <span className="font-medium">••••••••</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <Badge variant={adminData.accountStatus === "active" ? "default" : "secondary"} className="capitalize">
                {adminData.accountStatus}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Password Change:</span>
              <span className="font-medium">{adminData.requirePasswordChange ? "Required" : "Not Required"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Two-Factor Auth:</span>
              <span className="font-medium">{adminData.enableTwoFactor ? "Enabled" : "Disabled"}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">Account Activation</h4>
            <p className="text-sm text-blue-700 mt-1">
              Login credentials and account activation instructions will be sent to <strong>{adminData.email}</strong>{" "}
              once the account is created.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
