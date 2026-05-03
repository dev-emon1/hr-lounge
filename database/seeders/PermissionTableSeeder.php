<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class PermissionTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        //Permissions
        $permissions = [
            // SuperAdmin Module Permissions
            'Package-Read',
            'Package-Create',
            'Package-Edit',
            'Package-Delete',
            // User Module Permissions
            'User-Read',
            'User-Create',
            'User-Edit',
            'User-Delete',
            // Role Module Permissions
            'Role-Read',
            'Role-Create',
            'Role-Edit',
            'Role-Delete',
            // Permission Module Permissions
            'Permission-Read',
            'Permission-Create',
            'Permission-Edit',
            'Permission-Delete',
            // End SuperAdmin Module Permissions

            // Administration Module Permissions
            // company Profile Permissions
            'Company Definition-Read',
            'Company Definition-Create',
            'Company Definition-Edit',
            'Company Definition-Delete',

            'Company Hierarchy-Read',
            'Company Hierarchy-Create',
            'Company Hierarchy-Edit',
            'Company Hierarchy-Delete',

            'Location-Read',
            'Location-Create',
            'Location-Edit',
            'Location-Delete',

            'Sub Location-Read',
            'Sub Location-Create',
            'Sub Location-Edit',
            'Sub Location-Delete',

            'Cost Center-Read',
            'Cost Center-Create',
            'Cost Center-Edit',
            'Cost Center-Delete',

            'Salutation-Read',
            'Salutation-Create',
            'Salutation-Edit',
            'Salutation-Delete',

            'Relationships-Read',
            'Relationships-Create',
            'Relationships-Edit',
            'Relationships-Delete',

            'Employee Type-Read',
            'Employee Type-Create',
            'Employee Type-Edit',
            'Employee Type-Delete',

            'Employee Category-Read',
            'Employee Category-Create',
            'Employee Category-Edit',
            'Employee Category-Delete',

            'Education Board-Read',
            'Education Board-Create',
            'Education Board-Edit',
            'Education Board-Delete',

            'Exam Name-Read',
            'Exam Name-Create',
            'Exam Name-Edit',
            'Exam Name-Delete',

            'Attachment Type-Read',
            'Attachment Type-Create',
            'Attachment Type-Edit',
            'Attachment Type-Delete',

            'Non Cash Benefit-Read',
            'Non Cash Benefit-Create',
            'Non Cash Benefit-Edit',
            'Non Cash Benefit-Delete',
            
            // Housekeeping Module Permissions
            'Salary Grade-Read',
            'Salary Grade-Create',
            'Salary Grade-Edit',
            'Salary Grade-Delete',
            
            'Corporate Title-Read',
            'Corporate Title-Create',
            'Corporate Title-Edit',
            'Corporate Title-Delete',
            
            'Designation-Read',
            'Designation-Create',
            'Designation-Edit',
            'Designation-Delete',

            'Job Description-Read',
            'Job Description-Create',
            'Job Description-Edit',
            'Job Description-Delete',
            // End Administration Module Permissions
            // Employee Module Permissions
            'Employee-Read',
            'Employee-Create',
            'Employee-Edit',
            'Employee-Delete',

            'Reporting Hierarchy-Read',
            'Reporting Hierarchy-Create',
            'Reporting Hierarchy-Edit',
            'Reporting Hierarchy-Delete',

            // 'Supervisor-Engage',
            'Supervisor-Show',
            'Supervisor-Change',

            // end Employee Module Permissions
            'Org Chart-Company Structure',
            'Org Chart-Reporting Hierarchy',

            // Attendance Module Permissions
            'Shift Group-Read',
            'Shift Group-Create',
            'Shift Group-Edit',
            'Shift Group-Delete',

            'Break-Read',
            'Break-Create',
            'Break-Edit',
            'Break-Delete',

            'Shift Information-Read',
            'Shift Information-Create',
            'Shift Information-Edit',
            'Shift Information-Delete',
            
            'Shift Schedule-Read',
            'Shift Schedule-Create',
            
            'Shift Employee Assign-Read',
            'Shift Employee Assign-Create',
            'Shift Employee Move-Move',
            
            'Day Type-Read',
            'Day Type-Create',
            'Day Type-Edit',
            'Day Type-Delete',

            'Bulk Manual Attendance-ManualEntry',
            'Bulk Manual Attendance-Approve',
            'Bulk Manual Attendance-Reject',
            'Bulk Manual Attendance-Cancel',
            'Bulk Manual Attendance-Withdraw',
            'Bulk Manual Attendance-Print',
            'Bulk Manual Attendance-Email',

            'Shift Roster-Read',
            'Shift Roster-Create',
            'Shift Roster-Edit',
            'Shift Roster-Delete',

            // 'Attendance Configuration-Read',
            // 'Attendance Configuration-Create',
            // 'Attendance Configuration-Edit',
            // 'Attendance Configuration-Delete',

            // 'Biometric Device-Read',
            // 'Biometric Device-Create',
            // 'Biometric Device-Edit',
            // 'Biometric Device-Delete',

            // 'Biometric Log-Read',
            // 'Biometric Log-Create',
            // 'Biometric Log-Edit',
            // 'Biometric Log-Delete',

            // 'Attendance Log-Read',
            // 'Attendance Log-Create',
            // 'Attendance Log-Edit',
            // 'Attendance Log-Delete',

            // 'Attendance Exception-Read',
            // 'Attendance Exception-Create',
            // 'Attendance Exception-Edit',
            // 'Attendance Exception-Delete',

            // 'Attendance Regularization-Read',
            // 'Attendance Regularization-Create',
            // 'Attendance Regularization-Edit',
            // 'Attendance Regularization-Delete',
        
            'AttendanceReport-Read',
            'AttendanceReport-Create',
            'AttendanceReport-Edit',
            'AttendanceReport-Delete',

            // 'ManualAttendance-ManualEntry',
            // 'ManualAttendance-Create',
            // 'ManualAttendance-Edit',
            // 'ManualAttendance-Delete',

            // ESS (Employee Self Service Module Permissions)
            'My In & Out-List',
            'My In & Out-ManualEntry',


            'My Team In & Out-List',
            'My Team In & Out-ManualEntry',

            'My AttendanceReport-Read',
            'My AttendanceReport-Email',

            'My Team AttendanceReport-Read',
            'My Team AttendanceReport-Email',

            // Leave Module Permissions
            'LeaveYear-Read',
            'LeaveYear-Create',
            'LeaveYear-Edit',
            'LeaveYear-Delete',

            'HolidayType-Read',
            'HolidayType-Create',
            'HolidayType-Edit',
            'HolidayType-Delete',

            'CalendarGroup-Read',
            'CalendarGroup-Create',
            'CalendarGroup-Edit',
            'CalendarGroup-Delete',

            'HolidayCalendar-Read',
            'HolidayCalendar-Create',
            'HolidayCalendar-Edit',
            'HolidayCalendar-Delete',

            'LeavePolicy-Read',
            'LeavePolicy-Create',
            'LeavePolicy-Edit',
            'LeavePolicy-Delete',

            'leaveEntitlements-Read',
            'leaveEntitlements-Create',
            'leaveEntitlements-Edit',
            'leaveEntitlements-Delete',

            'LeaveDeduction-Read',
            'LeaveDeduction-Create',
            'LeaveDeduction-Edit',
            'LeaveDeduction-Delete',

            // Leave Application by Admin/Manager
            'LeaveApplication-Create',
            'LeaveApplication-Edit',
            'LeaveApplication-Delete',
            'LeaveApplication-Approve',
            'LeaveApplication-Reject',
            'LeaveApplication-Cancel',
            'LeaveApplication-Withdraw',

            // Leave Application by Employee(Self Service)
            'MyLeaveApplication-Read',
            'MyLeaveApplication-Create',
            'MyLeaveApplication-Edit',
            'MyLeaveApplication-Delete',
            'MyLeaveApplication-Cancel',
            'MyLeaveApplication-Withdraw',
            'MyLeaveApplication-Print',
            'MyLeaveApplication-Email',
            'MyLeaveApplication-Approve',
            'MyLeaveApplication-Reject',

            'LeaveReport-Read',
            'LeaveReport-Create',
            'LeaveReport-Edit',
            'LeaveReport-Delete',
            'LeaveReport-Print',

            // Maternity Leave Permissions
            'MaternityLeave-Read',
            'MaternityLeave-Create',
            'MaternityLeave-Edit',
            'MaternityLeave-Delete',
            'MaternityLeave-Approve',
            'MaternityLeave-Reject',
            'MaternityLeave-Cancel',
            'MaternityLeave-Withdraw',
            'MaternityLeave-Print',
            'MaternityLeave-Email',

            // Maternity Leave Permissions for Employee(Self Service)
            'MyMaternityLeave-Read',
            'MyMaternityLeave-Create',
            'MyMaternityLeave-Edit',
            'MyMaternityLeave-Delete',
            'MyMaternityLeave-Cancel',
            'MyMaternityLeave-Withdraw',
            'MyMaternityLeave-Print',
            'MyMaternityLeave-Email',

            // Loan Module Permissions
            'LoanType-Read',
            'LoanType-Create',
            'LoanType-Edit',
            'LoanType-Delete',

            'LoanConfiguration-Read',
            'LoanConfiguration-Create',
            'LoanConfiguration-Edit',
            'LoanConfiguration-Delete',

            'LoanRepayment-Read',
            'LoanRepayment-Create',
            'LoanRepayment-Edit',
            'LoanRepayment-Delete',
            'LoanRepayment-Approve',
            'LoanRepayment-Reject',
            'LoanRepayment-Cancel',
            'LoanRepayment-Withdraw',
            'LoanRepayment-Print',
            'LoanRepayment-Email',

            'LoanReport-Read',
            'LoanReport-Create',
            'LoanReport-Edit',
            'LoanReport-Delete',
            'LoanReport-Print',
            'LoanReport-Email',

            'LoanApplication-Read',
            'LoanApplication-Create',
            'LoanApplication-Edit',
            'LoanApplication-Delete',

            // Loan Application by Employee(Self Service)
            'MyLoanApplication-Read',
            'MyLoanApplication-Create',
            'MyLoanApplication-Edit',
            'MyLoanApplication-Delete',
            'MyLoanApplication-Print',
            'MyLoanApplication-Email',

            // Payroll Module Permissions
            'Payroll-Read',
            'Payroll-Create',
            'Payroll-Edit',
            'Payroll-Delete',
            'Payroll-Approve',
            'Payroll-Reject',
            'Payroll-Print',
            'Payroll-Email',

            'PayrollReport-Read',
            'PayrollReport-Create',
            'PayrollReport-Edit',
            'PayrollReport-Delete',
            'PayrollReport-Print',
            'PayrollReport-Email',

            // Recruitment Module Permissions
            'JobVacancy-Read',
            'JobVacancy-Create',
            'JobVacancy-Edit',
            'JobVacancy-Delete',
            'JobVacancy-Approve',
            'JobVacancy-Reject',
            'JobVacancy-Cancel',
            'JobVacancy-Withdraw',
            'JobVacancy-Print',
            'JobVacancy-Email',

            'JobApplication-Read',
            'JobApplication-Create',
            'JobApplication-Edit',
            'JobApplication-Delete',
            'JobApplication-Approve',
            'JobApplication-Reject',
            'JobApplication-Cancel',
            'JobApplication-Withdraw',
            'JobApplication-Print',
            'JobApplication-Email',

            'RecruitmentReport-Read',
            'RecruitmentReport-Create',
            'RecruitmentReport-Edit',
            'RecruitmentReport-Delete',
            'RecruitmentReport-Print',
            'RecruitmentReport-Email',

            // Claim Module Permissions
            'ClaimType-Read',
            'ClaimType-Create',
            'ClaimType-Edit',
            'ClaimType-Delete',

            'ClaimApplication-Read',
            'ClaimApplication-Create',
            'ClaimApplication-Edit',
            'ClaimApplication-Delete',

            'ClaimReport-Read',
            'ClaimReport-Create',
            'ClaimReport-Edit',
            'ClaimReport-Delete',
            'ClaimReport-Print',
            'ClaimReport-Email',

            // Claim Application by Employee(Self Service)
            'MyClaimApplication-Read',
            'MyClaimApplication-Create',
            'MyClaimApplication-Edit',
            'MyClaimApplication-Delete',
            'MyClaimApplication-Cancel',

            // Overtime Module Permissions
            'Overtime-Read',
            'Overtime-Create',
            'Overtime-Edit',
            'Overtime-Delete',
            'Overtime-Approve',

            // on demand permissions
            'Dashboard-Read',
            'Profile-Read',
            'Profile-Edit',
            'ChangePassword-Edit',
            'Notification-Read',
            'Notification-Delete',
            'AuditLog-Read',
            'SystemSetting-Edit',
            'DatabaseBackup-Create',
            'DatabaseBackup-Delete',
            'EmailTemplate-Read',
            'EmailTemplate-Edit',
            'SMS-Read',
            'SMS-Edit',
            'SMS-History',
            'Email-History',
            'ActivityLog-Read',
            'ActivityLog-Delete',
            'DataImport-Create',
            'DataImport-Read',
            'DataImport-Edit',
            'DataImport-Delete',
            'DataExport-Create',
            'DataExport-Read',
            'DataExport-Edit',
            'DataExport-Delete',
            'FileManager-Read',
            'FileManager-Create',
            'FileManager-Edit',
            'FileManager-Delete',
            'AuditTrail-Read',
            'AuditTrail-Delete',
            'TwoFactorAuth-Edit',
            'TwoFactorAuth-Disable',
            'TwoFactorAuth-Enable',
            'ActivityLog-Read',
            'ActivityLog-Delete',

            // Report Module Permissions
            'Report-Read',
            'Report-Create',
            'Report-Edit',
            'Report-Delete',

            // Employee lifecycle Module Permissions
            'LifeCycle-Read',
            'LifeCycle-Create',
            'LifeCycle-Edit',
            'LifeCycle-Delete',
            'LifeCycle-Approve',

            // WorkFlow/Approval Module Permissions
            'LeaveApproval-Read',
            'LeaveApproval-Approve',
            'LeaveApproval-Reject',
            'LeaveApproval-Cancel',
            'LeaveApproval-Withdraw',

            'MovementApproval-Read',
            'MovementApproval-Approve',
            'MovementApproval-Reject',
            'MovementApproval-Cancel',
            'MovementApproval-Withdraw',

            'AttendanceApproval-Read',
            'AttendanceApproval-Approve',
            'AttendanceApproval-Reject',
            'AttendanceApproval-Cancel',
            'AttendanceApproval-Withdraw',
            'AttendanceApproval-Print',
            'AttendanceApproval-Email',

            'OvertimeApproval-Read',
            'OvertimeApproval-Approve',
            'OvertimeApproval-Reject',
            'OvertimeApproval-Cancel',
            'OvertimeApproval-Withdraw',

            'SalaryApproval-Read',
            'SalaryApproval-Approve',
            'SalaryApproval-Reject',
            'SalaryApproval-Cancel',
            'SalaryApproval-Withdraw',

            'LoanApproval-Read',
            'LoanApproval-Approve',
            'LoanApproval-Reject',
            'LoanApproval-Cancel',
            'LoanApproval-Withdraw',

            'SeparationApproval-Read',
            'SeparationApproval-Approve',
            'SeparationApproval-Reject',
            'SeparationApproval-Cancel',
            'SeparationApproval-Withdraw',

            'BonusApproval-Read',
            'BonusApproval-Approve',
            'BonusApproval-Reject',
            'BonusApproval-Cancel',
            'BonusApproval-Withdraw',

            'AssetApproval-Read',
            'AssetApproval-Approve',
            'AssetApproval-Reject',
            'AssetApproval-Cancel',
            'AssetApproval-Withdraw',

            'PF WithdrawalApproval-Read',
            'PF WithdrawalApproval-Approve',
            'PF WithdrawalApproval-Reject',
            'PF WithdrawalApproval-Cancel',
            'PF WithdrawalApproval-Withdraw',

            'TransferApproval-Read',
            'TransferApproval-Approve',
            'TransferApproval-Reject',
            'TransferApproval-Cancel',
            'TransferApproval-Withdraw',

            'PromotionApproval-Read',
            'PromotionApproval-Approve',
            'PromotionApproval-Reject',
            'PromotionApproval-Cancel',
            'PromotionApproval-Withdraw',

            'AllowanceApproval-Read',
            'AllowanceApproval-Approve',
            'AllowanceApproval-Reject',
            'AllowanceApproval-Cancel',
            'AllowanceApproval-Withdraw',

            'DeductionApproval-Read',
            'DeductionApproval-Approve',
            'DeductionApproval-Reject',
            'DeductionApproval-Cancel',
            'DeductionApproval-Withdraw',

            'ClaimApproval-Read',
            'ClaimApproval-Approve',
            'ClaimApproval-Reject',
            'ClaimApproval-Cancel',
            'ClaimApproval-Withdraw',

            'ClaimApplicationApproval-Read',
            'ClaimApplicationApproval-Approve',
            'ClaimApplicationApproval-Reject',
            'ClaimApplicationApproval-Cancel',
            'ClaimApplicationApproval-Withdraw',

        ];

        // foreach ($permissions as $permission) {
        //     Permission::create(['name' => $permission]);
        // }

        foreach ($permissions as $permission) {
            // Split the permission name and group
            $parts = explode('-', $permission);
            $name = $permission;  // The full permission name (e.g., 'Package-Read')
            $group = $parts[0];   // The group (e.g., 'Package')

            // Create the permission with both name and group
            // Permission::create([
            //     'name' => $name,
            //     'group' => $group,
            // ]);
            Permission::firstOrCreate(
                ['name' => $name, 'guard_name' => 'web'], // unique check
                ['group' => $group]                       // extra fields
            );

        }

        // Role Seeder
        // $items = [
        //     ['name' => 'Admin', 'user_id' => 1],
        //     ['name' => 'Client', 'user_id' => 1],
        // ];

        // foreach ($items as $item) {
        //     Role::create([
        //         'name' => $item['name'],
        //         'user_id' => $item['user_id']
        //     ]);
        // }
        // $roles = [
        //     ['name' => 'Client',
        //     'Client',
        // ];
        // foreach ($roles as $role) {
        //     Role::create(['name' => $role]);
        // }
    }
}