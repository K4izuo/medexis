"use client"

import type React from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { AdminData } from "@/types/admin-data"

interface BasicInfoTabProps {
  adminData: AdminData
  errors: Record<string, string>
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  handleSelectChange: (name: string, value: string) => void
}

export function BasicInfoTab({
  adminData,
  errors,
  isLoading,
  handleInputChange,
  handleSelectChange,
}: BasicInfoTabProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 space-y-0">
      <div className="space-y-2">
        <Label htmlFor="firstName" className="text-sm font-medium">
          First Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="firstName"
          name="firstName"
          value={adminData.firstName}
          onChange={handleInputChange}
          disabled={isLoading}
          className={`h-10 ${errors.firstName ? "border-red-500" : ""}`}
          placeholder="Enter first name"
        />
        {errors.firstName && <p className="text-xs text-red-500">{errors.firstName}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="lastName" className="text-sm font-medium">
          Last Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="lastName"
          name="lastName"
          value={adminData.lastName}
          onChange={handleInputChange}
          disabled={isLoading}
          className={`h-10 ${errors.lastName ? "border-red-500" : ""}`}
          placeholder="Enter last name"
        />
        {errors.lastName && <p className="text-xs text-red-500">{errors.lastName}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="username" className="text-sm font-medium">
          Username <span className="text-red-500">*</span>
        </Label>
        <Input
          id="username"
          name="username"
          value={adminData.username}
          onChange={handleInputChange}
          disabled={isLoading}
          className={`h-10 ${errors.username ? "border-red-500" : ""}`}
          placeholder="Enter username"
        />
        {errors.username && <p className="text-xs text-red-500">{errors.username}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">
          Email Address <span className="text-red-500">*</span>
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={adminData.email}
          onChange={handleInputChange}
          disabled={isLoading}
          className={`h-10 ${errors.email ? "border-red-500" : ""}`}
          placeholder="Enter email address"
        />
        {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="employeeId" className="text-sm font-medium">
          Employee ID <span className="text-red-500">*</span>
        </Label>
        <Input
          id="employeeId"
          name="employeeId"
          value={adminData.employeeId}
          onChange={handleInputChange}
          disabled={isLoading}
          className={`h-10 ${errors.employeeId ? "border-red-500" : ""}`}
          placeholder="Enter employee ID"
        />
        {errors.employeeId && <p className="text-xs text-red-500">{errors.employeeId}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="department" className="text-sm font-medium">
          Department
        </Label>
        <Select value={adminData.department} onValueChange={(value) => handleSelectChange("department", value)}>
          <SelectTrigger className="h-10">
            <SelectValue placeholder="Select department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="administration">Administration</SelectItem>
            <SelectItem value="pharmacy">Pharmacy</SelectItem>
            <SelectItem value="inventory">Inventory Management</SelectItem>
            <SelectItem value="finance">Finance</SelectItem>
            <SelectItem value="it">IT Department</SelectItem>
            <SelectItem value="hr">Human Resources</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="position" className="text-sm font-medium">
          Position/Title
        </Label>
        <Input
          id="position"
          name="position"
          value={adminData.position}
          onChange={handleInputChange}
          disabled={isLoading}
          className="h-10"
          placeholder="Enter job position or title"
        />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="notes" className="text-sm font-medium">
          Additional Notes
        </Label>
        <Input
          id="notes"
          name="notes"
          value={adminData.notes}
          onChange={handleInputChange}
          disabled={isLoading}
          className="h-10"
          placeholder="Any additional notes or comments"
        />
      </div>
    </div>
  )
}
