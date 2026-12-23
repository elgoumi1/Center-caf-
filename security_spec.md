# HOME CAFFE Security Specification & Threat Model

## 1. Data Invariants
1. **Identity Integrity**: Users can only create their own `/users/{userId}` document (`uid == request.auth.uid`) and are strictly prevented from self-assigning elevated roles (`role == 'customer'` on creation). Only an admin can promote a user to `'seller'`, `'manufacturer'`, or `'admin'`.
2. **Verified Email Mandate**: All mutating write operations require `request.auth != null && request.auth.token.email_verified == true`.
3. **Catalog Provenance & Ownership**: Sellers can only create/edit/delete products where `sellerId == request.auth.uid` and `dataOrigin == 'seller_listed'`. Unpublished products (`published == false`) are hidden from public reads and list queries.
4. **PII Isolation**: Customer orders (`/orders/{orderId}`), user profiles (`/users/{userId}`), RFQs (`/rfqs/{rfqId}`), and vendor applications (`/vendorApplications/{applicationId}`) contain PII and are strictly gated to the document owner (`uid`) or verified admin.
5. **Master Gate on Subcollections**: `/orders/{orderId}/items/{itemId}` enforces relational sync via `get()` on the parent order document. `/products/{productId}/reviews/{reviewId}` verifies parent product existence via `exists()`.
6. **Terminal State & Temporal Integrity**: Timestamps (`createdAt`, `updatedAt`) must equal `request.time`. Orders in terminal states (`delivered`, `cancelled`) cannot be modified by customers.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Role Self-Escalation**: Creating `/users/u1` with `{ role: "admin" }`.
2. **Profile Role Tampering**: Updating `/users/u1` with `{ role: "seller" }` as a non-admin owner.
3. **Shadow Ghost Field Injection**: Creating `/products/p1` with an extra undeclared field `{ isOfficialPartner: true }`.
4. **Email Spoof Without Verification**: Accessing admin routes with `email: "mohamedelgoumi60@gmail.com"` when `email_verified: false`.
5. **Unauthenticated PII Read**: Calling `get` or `list` on `/orders` without auth.
6. **Cross-Tenant Order Read**: User B attempting `get` on User A's `/orders/ord_1`.
7. **Orphaned Order Item Write**: Creating `/orders/nonexistent/items/i1` when parent order does not exist or belongs to another user.
8. **Product Seller Impersonation**: Seller A creating a product with `sellerId: "seller_B"`.
9. **ID Poisoning**: Attempting `create` on `/products/../../invalid_id_over_128_chars` or special characters.
10. **Timestamp Backdating**: Creating a product or order with a client-forged past `createdAt` instead of `request.time`.
11. **Order Price/Total Tampering After Creation**: Customer updating `totalAmount` on an existing `/orders/ord_1`.
12. **Vendor Application Self-Approval**: Applicant creating `/vendorApplications/app1` with `status: "approved"` instead of `"pending"`.
