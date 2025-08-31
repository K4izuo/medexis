"use client"

import type React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { AdminData } from "@/types/admin-data"

interface SecurityTabProps {
  adminData: AdminData
  errors: Record<string, string>
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleSelectChange: (name: string, value: string) => void
}

export function SecurityTab({ adminData, errors, isLoading, handleInputChange, handleSelectChange }: SecurityTabProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Password Setup</CardTitle>
          <CardDescription>Set up login credentials for the admin account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium">
              Password <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={adminData.password}
                onChange={handleInputChange}
                disabled={isLoading}
                className={`h-10 pr-10 ${errors.password ? "border-red-500" : ""}`}
                placeholder="Enter password (min. 8 characters)"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm font-medium">
              Confirm Password <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={adminData.confirmPassword}
                onChange={handleInputChange}
                disabled={isLoading}
                className={`h-10 pr-10 ${errors.confirmPassword ? "border-red-500" : ""}`}
                placeholder="Confirm password"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword}</p>}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Security Settings</CardTitle>
          <CardDescription>Configure additional security options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="requirePasswordChange"
              name="requirePasswordChange"
              checked={adminData.requirePasswordChange}
              onCheckedChange={(checked) =>
                handleInputChange({
                  target: { name: "requirePasswordChange", type: "checkbox", checked } as unknown as EventTarget & HTMLInputElement,
                } as React.ChangeEvent<HTMLInputElement>)
              }
              disabled={isLoading}
            />
            <Label htmlFor="requirePasswordChange" className="text-sm font-medium">
              Require password change on first login
            </Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="enableTwoFactor"
              name="enableTwoFactor"
              checked={adminData.enableTwoFactor}
              onCheckedChange={(checked) =>
                handleInputChange({
                  target: { name: "enableTwoFactor", type: "checkbox", checked },
                } as React.ChangeEvent<HTMLInputElement>)
              }
              disabled={isLoading}
            />
            <Label htmlFor="enableTwoFactor" className="text-sm font-medium">
              Enable two-factor authentication
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="accountStatus" className="text-sm font-medium">
              Account Status
            </Label>
            <Select
              value={adminData.accountStatus}
              onValueChange={(value) => handleSelectChange("accountStatus", value)}
            >
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Select account status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="pending">Pending Activation</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
