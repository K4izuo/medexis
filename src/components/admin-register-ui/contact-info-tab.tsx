"use client"

import type React from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { AdminData } from "@/types/admin-data"

interface ContactInfoTabProps {
  adminData: AdminData
  errors: Record<string, string>
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  handleSelectChange: (name: string, value: string) => void
}

export function ContactInfoTab({ adminData, errors, isLoading, handleInputChange }: ContactInfoTabProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phoneNumber" className="text-sm font-medium">
            Phone Number <span className="text-red-500">*</span>
          </Label>
          <Input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            value={adminData.phoneNumber}
            onChange={handleInputChange}
            disabled={isLoading}
            className={`h-10 ${errors.phoneNumber ? "border-red-500" : ""}`}
            placeholder="Enter phone number"
          />
          {errors.phoneNumber && <p className="text-xs text-red-500">{errors.phoneNumber}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="alternatePhone" className="text-sm font-medium">
            Alternate Phone
          </Label>
          <Input
            id="alternatePhone"
            name="alternatePhone"
            type="tel"
            value={adminData.alternatePhone}
            onChange={handleInputChange}
            disabled={isLoading}
            className="h-10"
            placeholder="Enter alternate phone number"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address" className="text-sm font-medium">
          Address
        </Label>
        <Textarea
          id="address"
          name="address"
          value={adminData.address}
          onChange={handleInputChange}
          disabled={isLoading}
          className="min-h-[80px]"
          placeholder="Enter full address"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city" className="text-sm font-medium">
            City
          </Label>
          <Input
            id="city"
            name="city"
            value={adminData.city}
            onChange={handleInputChange}
            disabled={isLoading}
            className="h-10"
            placeholder="Enter city"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="state" className="text-sm font-medium">
            State
          </Label>
          <Input
            id="state"
            name="state"
            value={adminData.state}
            onChange={handleInputChange}
            disabled={isLoading}
            className="h-10"
            placeholder="Enter state"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="zipCode" className="text-sm font-medium">
            ZIP Code
          </Label>
          <Input
            id="zipCode"
            name="zipCode"
            value={adminData.zipCode}
            onChange={handleInputChange}
            disabled={isLoading}
            className="h-10"
            placeholder="Enter ZIP code"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="emergencyContact" className="text-sm font-medium">
            Emergency Contact Name
          </Label>
          <Input
            id="emergencyContact"
            name="emergencyContact"
            value={adminData.emergencyContact}
            onChange={handleInputChange}
            disabled={isLoading}
            className="h-10"
            placeholder="Enter emergency contact name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="emergencyPhone" className="text-sm font-medium">
            Emergency Contact Phone
          </Label>
          <Input
            id="emergencyPhone"
            name="emergencyPhone"
            type="tel"
            value={adminData.emergencyPhone}
            onChange={handleInputChange}
            disabled={isLoading}
            className="h-10"
            placeholder="Enter emergency contact phone"
          />
        </div>
      </div>
    </div>
  )
}
