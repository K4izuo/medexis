"use client"

import type React from "react"
import { useState, useEffect, useCallback, useMemo } from "react"
import { User, Shield, Phone, Lock, CheckCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { AnimatePresence, motion } from "framer-motion"
import { BasicInfoTab } from "@/components/admin-register-ui/basic-info-tab"
import { PermissionsTab } from "@/components/admin-register-ui/permissions-tab"
import { ContactInfoTab } from "@/components/admin-register-ui/contact-info-tab"
import { SecurityTab } from "@/components/admin-register-ui/security-tab"
import { SummaryTab } from "@/components/admin-register-ui/summary-tab"

type FieldErrors = {
  [key: string]: string
}

interface AddAdminModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: () => void
}

// Error Popup Component
const ErrorPopup = ({ error, onClose }: { error: string; onClose: () => void }) => {
  return (
    <div className="fixed bottom-4 left-0 right-0 flex justify-center items-center z-[200] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md"
      >
        <div className="bg-red-50 border-l-4 border-red-500 rounded-md shadow-lg">
          <div className="flex items-center p-3 sm:p-4">
            <div className="flex-shrink-0">
              <X className="h-5 w-5 text-red-500" />
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm sm:text-base text-red-700">{error}</p>
            </div>
            <button
              onClick={onClose}
              className="ml-auto flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-red-50 hover:bg-red-100 transition-colors"
            >
              <X className="h-4 w-4 text-red-500" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// Complete Step Component
const CompleteStep = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="h-[400px] px-3 sm:px-4 flex flex-col items-center justify-center">
      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
        <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
      </div>
      <h3 className="text-lg sm:text-xl font-medium text-center mb-2">Admin Added Successfully!</h3>
      <p className="text-xs sm:text-sm text-gray-500 text-center mb-4 px-3 sm:px-4">
        The admin account has been created and is now active. Login credentials have been sent to their email.
      </p>
      <Button onClick={onClose} className="bg-[#059669] hover:bg-[#047857] h-8 sm:h-9 text-xs sm:text-sm px-5 sm:px-6">
        Add Another Admin
      </Button>
    </div>
  )
}

export function AddAdminModal({ isOpen, onClose, onAdd }: AddAdminModalProps) {
  const [activeTab, setActiveTab] = useState("basic-info")
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState("")
  const [showPopupError, setShowPopupError] = useState(false)
  const [errorTimer, setErrorTimer] = useState<NodeJS.Timeout | null>(null)

  const tabs = ["basic-info", "permissions", "contact-info", "security", "summary"]

  const initialAdminData = useMemo(
    () => ({
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      employeeId: "",
      department: "",
      position: "",
      role: "",
      permissions: [] as string[],
      accessLevel: "",
      canManageUsers: false,
      canManageInventory: false,
      canViewReports: false,
      canManageSettings: false,
      phoneNumber: "",
      alternatePhone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      emergencyContact: "",
      emergencyPhone: "",
      password: "",
      confirmPassword: "",
      requirePasswordChange: true,
      enableTwoFactor: false,
      accountStatus: "active",
      notes: "",
    }),
    [],
  )

  const [adminData, setAdminData] = useState(initialAdminData)

  const requiredFieldsByTab = useMemo(
    () => ({
      "basic-info": ["firstName", "lastName", "username", "email", "employeeId"],
      permissions: ["role", "accessLevel"],
      "contact-info": ["phoneNumber"],
      security: ["password", "confirmPassword"],
    }),
    [],
  )

  const resetForm = useCallback(() => {
    setActiveTab("basic-info")
    setFormSubmitted(false)
    setAdminData(initialAdminData)
    setErrors({})
    setFormError("")
    setIsLoading(false)
  }, [initialAdminData])

  useEffect(() => {
    if (!isOpen && formSubmitted) {
      resetForm()
    }
  }, [isOpen, formSubmitted, resetForm])

  useEffect(() => {
    return () => {
      if (errorTimer) {
        clearTimeout(errorTimer)
      }
    }
  }, [errorTimer])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked

    setAdminData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))

    if (errors[name]) {
      const newErrors = { ...errors }
      delete newErrors[name]
      setErrors(newErrors)
      if (Object.keys(newErrors).length === 0 && formError && showPopupError) {
        if (errorTimer) {
          clearTimeout(errorTimer)
          setErrorTimer(null)
        }
        setFormError("")
        setShowPopupError(false)
      }
    }
  }

  const handleSelectChange = (name: string, value: string) => {
    setAdminData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      const newErrors = { ...errors }
      delete newErrors[name]
      setErrors(newErrors)
      if (Object.keys(newErrors).length === 0 && formError && showPopupError) {
        if (errorTimer) {
          clearTimeout(errorTimer)
          setErrorTimer(null)
        }
        setFormError("")
        setShowPopupError(false)
      }
    }
  }

  const handlePermissionChange = (permissions: string[]) => {
    setAdminData((prev) => ({ ...prev, permissions }))
  }

  const validateTab = (tabId: string): boolean => {
    const newErrors: FieldErrors = {}
    let isValid = true

    const requiredFields = requiredFieldsByTab[tabId as keyof typeof requiredFieldsByTab] || []

    requiredFields.forEach((field) => {
      if (!adminData[field as keyof typeof adminData]) {
        newErrors[field] = "This field is required"
        isValid = false
      }
    })

    // Additional validation for security tab
    if (tabId === "security") {
      if (adminData.password !== adminData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match"
        isValid = false
      }
      if (adminData.password && adminData.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters long"
        isValid = false
      }
    }

    // Email validation
    if (tabId === "basic-info" && adminData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(adminData.email)) {
        newErrors.email = "Please enter a valid email address"
        isValid = false
      }
    }

    setErrors(newErrors)
    return isValid
  }

  const handleNext = () => {
    if (errorTimer) {
      clearTimeout(errorTimer)
      setErrorTimer(null)
    }

    const currentTabIndex = tabs.indexOf(activeTab)
    if (!validateTab(activeTab)) {
      setFormError("Please fill in all required fields before proceeding")
      setShowPopupError(true)
      const timer = setTimeout(() => {
        setShowPopupError(false)
      }, 5000)
      setErrorTimer(timer)
      return
    }

    if (currentTabIndex < tabs.length - 1) {
      setActiveTab(tabs[currentTabIndex + 1])
    }
  }

  const handlePrevious = () => {
    const currentTabIndex = tabs.indexOf(activeTab)
    if (currentTabIndex > 0) {
      setActiveTab(tabs[currentTabIndex - 1])
      setFormError("")
    }
  }

  const handleSubmit = async () => {
    if (errorTimer) {
      clearTimeout(errorTimer)
      setErrorTimer(null)
    }

    // Validate all tabs
    let allValid = true
    const allErrors: FieldErrors = {}

    Object.keys(requiredFieldsByTab).forEach((tabId) => {
      const requiredFields = requiredFieldsByTab[tabId as keyof typeof requiredFieldsByTab]
      requiredFields.forEach((field) => {
        if (!adminData[field as keyof typeof adminData]) {
          allErrors[field] = "This field is required"
          allValid = false
        }
      })
    })

    // Additional validations
    if (adminData.password !== adminData.confirmPassword) {
      allErrors.confirmPassword = "Passwords do not match"
      allValid = false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (adminData.email && !emailRegex.test(adminData.email)) {
      allErrors.email = "Please enter a valid email address"
      allValid = false
    }

    if (!allValid) {
      setErrors(allErrors)
      setFormError("Please fill in all required fields and fix any errors before submitting")
      setShowPopupError(true)
      const timer = setTimeout(() => {
        setShowPopupError(false)
      }, 5000)
      setErrorTimer(timer)
      return
    }

    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log("Admin data submitted:", adminData)
      setActiveTab("complete")
      setFormSubmitted(true)
      onAdd()
    } catch (error) {
      console.error("Error submitting form:", error)
      setFormError("An error occurred while creating the admin account. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (activeTab === "complete") {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[500px] max-h-[95vh] w-[97vw] overflow-hidden p-6">
          <DialogTitle className="sr-only">Admin Added Successfully</DialogTitle>
          <DialogDescription className="sr-only">
            Admin account has been successfully created and is now active
          </DialogDescription>
          <CompleteStep onClose={onClose} />
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[650px] md:max-w-[750px] lg:max-w-[850px] max-h-[90vh] w-[97vw] overflow-hidden p-0">
        {/* Header - Fixed at top */}
        <div className="p-6 pb-0">
          <DialogTitle className="text-xl font-semibold text-gray-900">Add New Admin</DialogTitle>
          <DialogDescription className="text-sm text-gray-600">
            Create a new admin account with appropriate permissions and access levels
          </DialogDescription>
        </div>

        {/* Tab navigation and content in the same Tabs component */}
        <div className="flex flex-col h-[calc(90vh-180px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full">
            <div className="px-6 pt-4">
              <TabsList className="grid w-full grid-cols-5 mb-2">
                <TabsTrigger value="basic-info" className="flex items-center gap-2 pointer-events-none" disabled>
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Basic Info</span>
                </TabsTrigger>
                <TabsTrigger value="permissions" className="flex items-center gap-2 pointer-events-none" disabled>
                  <Shield className="h-4 w-4" />
                  <span className="hidden sm:inline">Permissions</span>
                </TabsTrigger>
                <TabsTrigger value="contact-info" className="flex items-center gap-2 pointer-events-none" disabled>
                  <Phone className="h-4 w-4" />
                  <span className="hidden sm:inline">Contact</span>
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center gap-2 pointer-events-none" disabled>
                  <Lock className="h-4 w-4" />
                  <span className="hidden sm:inline">Security</span>
                </TabsTrigger>
                <TabsTrigger value="summary" className="flex items-center gap-2 pointer-events-none" disabled>
                  <CheckCircle className="h-4 w-4" />
                  <span className="hidden sm:inline">Summary</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Content area - Only show scrollbars when needed */}
            <div className="flex-1 overflow-hidden">
              <div className="h-full px-6 py-2">
                <TabsContent value="basic-info" className="mt-0 space-y-3 pb-4 h-full overflow-y-auto">
                  <BasicInfoTab
                    adminData={adminData}
                    errors={errors}
                    isLoading={isLoading}
                    handleInputChange={handleInputChange}
                    handleSelectChange={handleSelectChange}
                  />
                </TabsContent>

                <TabsContent value="permissions" className="mt-0 space-y-3 pb-4 h-full overflow-y-auto">
                  <PermissionsTab
                    adminData={adminData}
                    errors={errors}
                    isLoading={isLoading}
                    handleInputChange={handleInputChange}
                    handleSelectChange={handleSelectChange}
                    handlePermissionChange={handlePermissionChange}
                  />
                </TabsContent>

                <TabsContent value="contact-info" className="mt-0 space-y-3 pb-4 h-full overflow-y-auto">
                  <ContactInfoTab
                    adminData={adminData}
                    errors={errors}
                    isLoading={isLoading}
                    handleInputChange={handleInputChange}
                    handleSelectChange={handleSelectChange}
                  />
                </TabsContent>

                <TabsContent value="security" className="mt-0 space-y-3 pb-4 h-full overflow-y-auto">
                  <SecurityTab
                    adminData={adminData}
                    errors={errors}
                    isLoading={isLoading}
                    handleInputChange={handleInputChange}
                    handleSelectChange={handleSelectChange}
                  />
                </TabsContent>

                <TabsContent value="summary" className="mt-0 space-y-3 pb-4 h-full overflow-y-auto">
                  <SummaryTab adminData={adminData} />
                </TabsContent>
              </div>
            </div>
          </Tabs>
        </div>

        {/* Button area - Always visible at bottom */}
        <div className="border-t bg-white p-6 pt-4">
          <div className="flex justify-between items-center">
            <div>
              {activeTab !== "basic-info" && activeTab !== "summary" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={isLoading}
                  className="h-10 sm:h-11 text-sm px-6 bg-transparent"
                >
                  Previous
                </Button>
              )}
              {activeTab === "summary" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={isLoading}
                  className="h-10 sm:h-11 text-sm px-6 bg-transparent"
                >
                  Back to Security
                </Button>
              )}
            </div>
            <div>
              {activeTab !== "summary" ? (
                <Button
                  onClick={handleNext}
                  disabled={isLoading}
                  className="bg-[#059669] hover:bg-[#047857] h-10 sm:h-11 text-sm px-8 font-medium"
                >
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      Processing...
                    </>
                  ) : (
                    "Next"
                  )}
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="bg-[#059669] hover:bg-[#047857] h-10 sm:h-11 text-sm px-8 font-medium"
                >
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      Creating Admin...
                    </>
                  ) : (
                    "Create Admin"
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Error Popup */}
        <AnimatePresence>
          {showPopupError && formError && <ErrorPopup error={formError} onClose={() => setShowPopupError(false)} />}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
