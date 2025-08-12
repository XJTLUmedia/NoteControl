'use client'

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheckIcon,
  EyeIcon,
  LockClosedIcon,
  DocumentTextIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';
import Layout from '../components/Layout/Layout';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <Layout>
      <div className="container-custom py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-primary-600 hover:text-primary-500 mb-4"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center">
            <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-primary-100 mb-6">
              <ShieldCheckIcon className="h-8 w-8 text-primary-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Last updated: January 1, 2025
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="prose prose-lg max-w-none">
              
              {/* Overview */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <EyeIcon className="h-6 w-6 text-primary-600 mr-3" />
                  Overview
                </h2>
                <p className="text-gray-700 mb-4">
                  The Federal Document Management System ("NoteControl", "we", "us", or "our") is committed to protecting 
                  your privacy and ensuring the security of your personal information. This Privacy Policy describes how we 
                  collect, use, disclose, and safeguard your information when you use our document management platform.
                </p>
                <p className="text-gray-700">
                  This policy applies to all users of our system, including federal employees, contractors, and authorized 
                  third parties who access our platform for official government business.
                </p>
              </section>

              {/* Information We Collect */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Information</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Name, email address, and contact information</li>
                  <li>Government employee ID or contractor identification</li>
                  <li>Agency affiliation and role within the organization</li>
                  <li>Authentication credentials and security clearance level</li>
                  <li>Professional title and department information</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Usage Information</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Documents accessed, created, modified, or deleted</li>
                  <li>Search queries and filter preferences</li>
                  <li>Login times and session duration</li>
                  <li>IP addresses and device information</li>
                  <li>Browser type and operating system</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Document Information</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Document content, metadata, and version history</li>
                  <li>Comments, annotations, and collaborative edits</li>
                  <li>Document sharing and access permissions</li>
                  <li>Workflow status and approval chains</li>
                </ul>
              </section>

              {/* How We Use Information */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <DocumentTextIcon className="h-6 w-6 text-primary-600 mr-3" />
                  How We Use Your Information
                </h2>
                
                <p className="text-gray-700 mb-4">We use the collected information for the following purposes:</p>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">System Operations</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Providing access to documents and regulatory information</li>
                  <li>Maintaining user accounts and authentication</li>
                  <li>Enabling collaboration and document sharing</li>
                  <li>Processing document workflows and approvals</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Security and Compliance</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Monitoring for unauthorized access or security breaches</li>
                  <li>Maintaining audit trails for compliance purposes</li>
                  <li>Enforcing access controls and permissions</li>
                  <li>Investigating potential policy violations</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">System Improvement</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Analyzing usage patterns to improve functionality</li>
                  <li>Identifying and resolving technical issues</li>
                  <li>Developing new features and capabilities</li>
                  <li>Optimizing system performance and reliability</li>
                </ul>
              </section>

              {/* Information Sharing */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Sharing and Disclosure</h2>
                
                <p className="text-gray-700 mb-4">
                  We may share your information in the following circumstances:
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Within Government</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>With other federal agencies as required for official business</li>
                  <li>With supervisors and colleagues for collaborative work</li>
                  <li>With IT administrators for system maintenance and security</li>
                  <li>With oversight bodies for compliance and audit purposes</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Legal Requirements</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>In response to court orders or legal process</li>
                  <li>To comply with Freedom of Information Act (FOIA) requests</li>
                  <li>For national security or law enforcement purposes</li>
                  <li>To protect the rights and safety of individuals</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Service Providers</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>With authorized contractors who support system operations</li>
                  <li>With cloud service providers under strict security agreements</li>
                  <li>With technical support vendors for maintenance purposes</li>
                </ul>
              </section>

              {/* Data Security */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <LockClosedIcon className="h-6 w-6 text-primary-600 mr-3" />
                  Data Security
                </h2>
                
                <p className="text-gray-700 mb-4">
                  We implement comprehensive security measures to protect your information:
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Technical Safeguards</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>End-to-end encryption for data transmission and storage</li>
                  <li>Multi-factor authentication for user access</li>
                  <li>Regular security assessments and penetration testing</li>
                  <li>Automated monitoring for suspicious activities</li>
                  <li>Secure backup and disaster recovery procedures</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Administrative Safeguards</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Role-based access controls and least privilege principles</li>
                  <li>Regular security training for all personnel</li>
                  <li>Incident response and breach notification procedures</li>
                  <li>Vendor security assessments and agreements</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Physical Safeguards</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Secure data centers with restricted access</li>
                  <li>Environmental controls and monitoring</li>
                  <li>Secure disposal of hardware and media</li>
                </ul>
              </section>

              {/* Your Rights */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights and Choices</h2>
                
                <p className="text-gray-700 mb-4">As a user of our system, you have the following rights:</p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Access and Correction</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Request access to your personal information</li>
                  <li>Correct inaccurate or incomplete information</li>
                  <li>Update your profile and contact details</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Privacy Controls</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Control document sharing and collaboration settings</li>
                  <li>Manage notification preferences</li>
                  <li>Review your activity and access logs</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Data Retention</h3>
                <p className="text-gray-700 mb-4">
                  We retain your information in accordance with federal records retention schedules and 
                  applicable laws. Personal information is retained only as long as necessary for official 
                  business purposes or as required by law.
                </p>
              </section>

              {/* Cookies and Tracking */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking Technologies</h2>
                
                <p className="text-gray-700 mb-4">
                  We use cookies and similar technologies to enhance your experience:
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Essential Cookies</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Session management and authentication</li>
                  <li>Security and fraud prevention</li>
                  <li>System functionality and performance</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">Analytics Cookies</h3>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Usage statistics and performance monitoring</li>
                  <li>Feature usage and user behavior analysis</li>
                  <li>System optimization and improvement</li>
                </ul>

                <p className="text-gray-700 mb-4">
                  You can manage cookie preferences through your browser settings, though disabling 
                  certain cookies may affect system functionality.
                </p>
              </section>

              {/* Contact Information */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                
                <p className="text-gray-700 mb-4">
                  If you have questions about this Privacy Policy or our privacy practices, please contact us:
                </p>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Privacy Officer</h3>
                  <p className="text-gray-700 mb-2">
                    <strong>Email:</strong> privacy@notecontrol.gov
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Phone:</strong> 1-800-NOTECONTROL (1-800-668-3266)
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Mail:</strong><br />
                    Privacy Officer<br />
                    Federal Document Management Office<br />
                    1234 Constitution Avenue NW<br />
                    Washington, DC 20001
                  </p>
                </div>
              </section>

              {/* Changes to Policy */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
                
                <p className="text-gray-700 mb-4">
                  We may update this Privacy Policy from time to time to reflect changes in our practices, 
                  technology, or legal requirements. We will notify users of material changes through:
                </p>

                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Email notifications to registered users</li>
                  <li>Prominent notices on our website</li>
                  <li>System announcements within the platform</li>
                </ul>

                <p className="text-gray-700">
                  Your continued use of the system after any changes indicates your acceptance of the 
                  updated Privacy Policy.
                </p>
              </section>

              {/* Compliance */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Regulatory Compliance</h2>
                
                <p className="text-gray-700 mb-4">
                  This Privacy Policy and our privacy practices comply with applicable federal laws and regulations, including:
                </p>

                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Privacy Act of 1974</li>
                  <li>Federal Information Security Management Act (FISMA)</li>
                  <li>Freedom of Information Act (FOIA)</li>
                  <li>Government Paperwork Elimination Act</li>
                  <li>Federal Records Act</li>
                  <li>OMB Memoranda on Privacy and Security</li>
                </ul>
              </section>

            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-12 text-center">
          <div className="space-x-6">
            <Link href="/terms" className="text-primary-600 hover:text-primary-700">
              Terms of Service
            </Link>
            <Link href="/contact" className="text-primary-600 hover:text-primary-700">
              Contact Us
            </Link>
            <Link href="/help" className="text-primary-600 hover:text-primary-700">
              Help Center
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PrivacyPolicyPage;
