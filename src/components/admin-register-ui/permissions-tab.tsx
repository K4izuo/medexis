"use client"

import type React from "react"

import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { AdminData } from "@/types/admin-data"

interface PermissionsTabProps {
  adminData: AdminData
  errors: Record<string, string>
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleSelectChange: (name: string, value: string) => void
  handlePermissionChange: (permissions: string[]) => void
}

export function PermissionsTab({
  adminData,
  errors,
  isLoading,
  handleInputChange,
  handleSelectChange,
}: PermissionsTabProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="role" className="text-sm font-medium">
            Admin Role <span className="text-red-500">*</span>
          </Label>
          <Select value={adminData.role} onValueChange={(value) => handleSelectChange("role", value)}>
            <SelectTrigger className={`h-10 ${errors.role ? "border-red-500" : ""}`}>
              <SelectValue placeholder="Select admin role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="super-admin">Super Administrator</SelectItem>
              <SelectItem value="admin">Administrator</SelectItem>
              <SelectItem value="manager">Manager</SelectItem>
              <SelectItem value="supervisor">Supervisor</SelectItem>
              <SelectItem value="operator">Operator</SelectItem>
            </SelectContent>
          </Select>
          {errors.role && <p className="text-xs text-red-500">{errors.role}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="accessLevel" className="text-sm font-medium">
            Access Level <span className="text-red-500">*</span>
          </Label>
          <Select value={adminData.accessLevel} onValueChange={(value) => handleSelectChange("accessLevel", value)}>
            <SelectTrigger className={`h-10 ${errors.accessLevel ? "border-red-500" : ""}`}>
              <SelectValue placeholder="Select access level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="full">Full Access</SelectItem>
              <SelectItem value="limited">Limited Access</SelectItem>
              <SelectItem value="read-only">Read Only</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>
          {errors.accessLevel && <p className="text-xs text-red-500">{errors.accessLevel}</p>}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">System Permissions</CardTitle>
          <CardDescription>Select the specific permissions this admin should have</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="canManageUsers"
              name="canManageUsers"
              checked={adminData.canManageUsers}
              onCheckedChange={(checked) =>
                handleInputChange({
                  target: { name: "canManageUsers", type: "checkbox", checked },
                } as React.ChangeEvent<HTMLInputElement>)
              }
              disabled={isLoading}
            />
            <Label htmlFor="canManageUsers" className="text-sm font-medium">
              Manage Users & Admins
            </Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="canManageInventory"
              name="canManageInventory"
              checked={adminData.canManageInventory}
              onCheckedChange={(checked) =>
                handleInputChange({
                  target: { name: "canManageInventory", type: "checkbox", checked },
                } as React.ChangeEvent<HTMLInputElement>)
              }
              disabled={isLoading}
            />
            <Label htmlFor="canManageInventory" className="text-sm font-medium">
              Manage Inventory & Stock
            </Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="canViewReports"
              name="canViewReports"
              checked={adminData.canViewReports}
              onCheckedChange={(checked) =>
                handleInputChange({
                  target: { name: "canViewReports", type: "checkbox", checked },
                } as React.ChangeEvent<HTMLInputElement>)
              }
              disabled={isLoading}
            />
            <Label htmlFor="canViewReports" className="text-sm font-medium">
              View & Generate Reports
            </Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="canManageSettings"
              name="canManageSettings"
              checked={adminData.canManageSettings}
              onCheckedChange={(checked) =>
                handleInputChange({
                  target: { name: "canManageSettings", type: "checkbox", checked },
                } as React.ChangeEvent<HTMLInputElement>)
              }
              disabled={isLoading}
            />
            <Label htmlFor="canManageSettings" className="text-sm font-medium">
              Manage System Settings
            </Label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
