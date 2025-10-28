'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

type Territory = { id: string; name: string };
type ZipCode = { id: string; zipCode: string; city: string; state: string };

// Master zip code data - common US zip codes
const MASTER_ZIP_CODES = [
  { zipCode: '10001', city: 'New York', state: 'NY' },
  { zipCode: '10002', city: 'New York', state: 'NY' },
  { zipCode: '10003', city: 'New York', state: 'NY' },
  { zipCode: '10004', city: 'New York', state: 'NY' },
  { zipCode: '10005', city: 'New York', state: 'NY' },
  { zipCode: '10006', city: 'New York', state: 'NY' },
  { zipCode: '10007', city: 'New York', state: 'NY' },
  { zipCode: '10009', city: 'New York', state: 'NY' },
  { zipCode: '10010', city: 'New York', state: 'NY' },
  { zipCode: '10011', city: 'New York', state: 'NY' },
  { zipCode: '10012', city: 'New York', state: 'NY' },
  { zipCode: '10013', city: 'New York', state: 'NY' },
  { zipCode: '10014', city: 'New York', state: 'NY' },
  { zipCode: '10016', city: 'New York', state: 'NY' },
  { zipCode: '10017', city: 'New York', state: 'NY' },
  { zipCode: '10018', city: 'New York', state: 'NY' },
  { zipCode: '10019', city: 'New York', state: 'NY' },
  { zipCode: '10020', city: 'New York', state: 'NY' },
  { zipCode: '10021', city: 'New York', state: 'NY' },
  { zipCode: '10022', city: 'New York', state: 'NY' },
  { zipCode: '10023', city: 'New York', state: 'NY' },
  { zipCode: '10024', city: 'New York', state: 'NY' },
  { zipCode: '10025', city: 'New York', state: 'NY' },
  { zipCode: '10026', city: 'New York', state: 'NY' },
  { zipCode: '10027', city: 'New York', state: 'NY' },
  { zipCode: '10028', city: 'New York', state: 'NY' },
  { zipCode: '10029', city: 'New York', state: 'NY' },
  { zipCode: '10030', city: 'New York', state: 'NY' },
  { zipCode: '10031', city: 'New York', state: 'NY' },
  { zipCode: '10032', city: 'New York', state: 'NY' },
  { zipCode: '10033', city: 'New York', state: 'NY' },
  { zipCode: '10034', city: 'New York', state: 'NY' },
  { zipCode: '10035', city: 'New York', state: 'NY' },
  { zipCode: '10036', city: 'New York', state: 'NY' },
  { zipCode: '10037', city: 'New York', state: 'NY' },
  { zipCode: '10038', city: 'New York', state: 'NY' },
  { zipCode: '10039', city: 'New York', state: 'NY' },
  { zipCode: '10040', city: 'New York', state: 'NY' },
  { zipCode: '10044', city: 'New York', state: 'NY' },
  { zipCode: '10065', city: 'New York', state: 'NY' },
  { zipCode: '10069', city: 'New York', state: 'NY' },
  { zipCode: '10075', city: 'New York', state: 'NY' },
  { zipCode: '10128', city: 'New York', state: 'NY' },
  { zipCode: '90001', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90002', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90003', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90004', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90005', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90006', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90007', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90008', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90010', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90011', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90012', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90013', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90014', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90015', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90016', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90017', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90018', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90019', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90020', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90021', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90022', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90023', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90024', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90025', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90026', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90027', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90028', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90029', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90030', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90031', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90032', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90033', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90034', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90035', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90036', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90037', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90038', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90039', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90040', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90041', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90042', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90043', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90044', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90045', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90046', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90047', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90048', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90049', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90056', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90057', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90058', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90059', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90061', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90062', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90063', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90064', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90065', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90066', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90067', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90068', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90069', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90071', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90077', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90094', city: 'Los Angeles', state: 'CA' },
  { zipCode: '90210', city: 'Beverly Hills', state: 'CA' },
  { zipCode: '90211', city: 'Beverly Hills', state: 'CA' },
  { zipCode: '90212', city: 'Beverly Hills', state: 'CA' },
  { zipCode: '60601', city: 'Chicago', state: 'IL' },
  { zipCode: '60602', city: 'Chicago', state: 'IL' },
  { zipCode: '60603', city: 'Chicago', state: 'IL' },
  { zipCode: '60604', city: 'Chicago', state: 'IL' },
  { zipCode: '60605', city: 'Chicago', state: 'IL' },
  { zipCode: '60606', city: 'Chicago', state: 'IL' },
  { zipCode: '60607', city: 'Chicago', state: 'IL' },
  { zipCode: '60608', city: 'Chicago', state: 'IL' },
  { zipCode: '60609', city: 'Chicago', state: 'IL' },
  { zipCode: '60610', city: 'Chicago', state: 'IL' },
  { zipCode: '60611', city: 'Chicago', state: 'IL' },
  { zipCode: '60612', city: 'Chicago', state: 'IL' },
  { zipCode: '60613', city: 'Chicago', state: 'IL' },
  { zipCode: '60614', city: 'Chicago', state: 'IL' },
  { zipCode: '60615', city: 'Chicago', state: 'IL' },
  { zipCode: '60616', city: 'Chicago', state: 'IL' },
  { zipCode: '60617', city: 'Chicago', state: 'IL' },
  { zipCode: '60618', city: 'Chicago', state: 'IL' },
  { zipCode: '60619', city: 'Chicago', state: 'IL' },
  { zipCode: '60620', city: 'Chicago', state: 'IL' },
  { zipCode: '60621', city: 'Chicago', state: 'IL' },
  { zipCode: '60622', city: 'Chicago', state: 'IL' },
  { zipCode: '60623', city: 'Chicago', state: 'IL' },
  { zipCode: '60624', city: 'Chicago', state: 'IL' },
  { zipCode: '60625', city: 'Chicago', state: 'IL' },
  { zipCode: '60626', city: 'Chicago', state: 'IL' },
  { zipCode: '60628', city: 'Chicago', state: 'IL' },
  { zipCode: '60629', city: 'Chicago', state: 'IL' },
  { zipCode: '60630', city: 'Chicago', state: 'IL' },
  { zipCode: '60631', city: 'Chicago', state: 'IL' },
  { zipCode: '60632', city: 'Chicago', state: 'IL' },
  { zipCode: '60633', city: 'Chicago', state: 'IL' },
  { zipCode: '60634', city: 'Chicago', state: 'IL' },
  { zipCode: '60636', city: 'Chicago', state: 'IL' },
  { zipCode: '60637', city: 'Chicago', state: 'IL' },
  { zipCode: '60638', city: 'Chicago', state: 'IL' },
  { zipCode: '60639', city: 'Chicago', state: 'IL' },
  { zipCode: '60640', city: 'Chicago', state: 'IL' },
  { zipCode: '60641', city: 'Chicago', state: 'IL' },
  { zipCode: '60642', city: 'Chicago', state: 'IL' },
  { zipCode: '60643', city: 'Chicago', state: 'IL' },
  { zipCode: '60644', city: 'Chicago', state: 'IL' },
  { zipCode: '60645', city: 'Chicago', state: 'IL' },
  { zipCode: '60646', city: 'Chicago', state: 'IL' },
  { zipCode: '60647', city: 'Chicago', state: 'IL' },
  { zipCode: '60649', city: 'Chicago', state: 'IL' },
  { zipCode: '60651', city: 'Chicago', state: 'IL' },
  { zipCode: '60652', city: 'Chicago', state: 'IL' },
  { zipCode: '60653', city: 'Chicago', state: 'IL' },
  { zipCode: '60654', city: 'Chicago', state: 'IL' },
  { zipCode: '60655', city: 'Chicago', state: 'IL' },
  { zipCode: '60656', city: 'Chicago', state: 'IL' },
  { zipCode: '60657', city: 'Chicago', state: 'IL' },
  { zipCode: '60659', city: 'Chicago', state: 'IL' },
  { zipCode: '60660', city: 'Chicago', state: 'IL' },
  { zipCode: '60661', city: 'Chicago', state: 'IL' },
  { zipCode: '77001', city: 'Houston', state: 'TX' },
  { zipCode: '77002', city: 'Houston', state: 'TX' },
  { zipCode: '77003', city: 'Houston', state: 'TX' },
  { zipCode: '77004', city: 'Houston', state: 'TX' },
  { zipCode: '77005', city: 'Houston', state: 'TX' },
  { zipCode: '77006', city: 'Houston', state: 'TX' },
  { zipCode: '77007', city: 'Houston', state: 'TX' },
  { zipCode: '77008', city: 'Houston', state: 'TX' },
  { zipCode: '77009', city: 'Houston', state: 'TX' },
  { zipCode: '77010', city: 'Houston', state: 'TX' },
  { zipCode: '77011', city: 'Houston', state: 'TX' },
  { zipCode: '77012', city: 'Houston', state: 'TX' },
  { zipCode: '77013', city: 'Houston', state: 'TX' },
  { zipCode: '77014', city: 'Houston', state: 'TX' },
  { zipCode: '77015', city: 'Houston', state: 'TX' },
  { zipCode: '77016', city: 'Houston', state: 'TX' },
  { zipCode: '77017', city: 'Houston', state: 'TX' },
  { zipCode: '77018', city: 'Houston', state: 'TX' },
  { zipCode: '77019', city: 'Houston', state: 'TX' },
  { zipCode: '77020', city: 'Houston', state: 'TX' },
  { zipCode: '77021', city: 'Houston', state: 'TX' },
  { zipCode: '77022', city: 'Houston', state: 'TX' },
  { zipCode: '77023', city: 'Houston', state: 'TX' },
  { zipCode: '77024', city: 'Houston', state: 'TX' },
  { zipCode: '77025', city: 'Houston', state: 'TX' },
  { zipCode: '77026', city: 'Houston', state: 'TX' },
  { zipCode: '77027', city: 'Houston', state: 'TX' },
  { zipCode: '77028', city: 'Houston', state: 'TX' },
  { zipCode: '77029', city: 'Houston', state: 'TX' },
  { zipCode: '77030', city: 'Houston', state: 'TX' },
  { zipCode: '77031', city: 'Houston', state: 'TX' },
  { zipCode: '77032', city: 'Houston', state: 'TX' },
  { zipCode: '77033', city: 'Houston', state: 'TX' },
  { zipCode: '77034', city: 'Houston', state: 'TX' },
  { zipCode: '77035', city: 'Houston', state: 'TX' },
  { zipCode: '77036', city: 'Houston', state: 'TX' },
  { zipCode: '77037', city: 'Houston', state: 'TX' },
  { zipCode: '77038', city: 'Houston', state: 'TX' },
  { zipCode: '77039', city: 'Houston', state: 'TX' },
  { zipCode: '77040', city: 'Houston', state: 'TX' },
  { zipCode: '77041', city: 'Houston', state: 'TX' },
  { zipCode: '77042', city: 'Houston', state: 'TX' },
  { zipCode: '77043', city: 'Houston', state: 'TX' },
  { zipCode: '77044', city: 'Houston', state: 'TX' },
  { zipCode: '77045', city: 'Houston', state: 'TX' },
  { zipCode: '77046', city: 'Houston', state: 'TX' },
  { zipCode: '77047', city: 'Houston', state: 'TX' },
  { zipCode: '77048', city: 'Houston', state: 'TX' },
  { zipCode: '77049', city: 'Houston', state: 'TX' },
  { zipCode: '77050', city: 'Houston', state: 'TX' },
  { zipCode: '77051', city: 'Houston', state: 'TX' },
  { zipCode: '77052', city: 'Houston', state: 'TX' },
  { zipCode: '77053', city: 'Houston', state: 'TX' },
  { zipCode: '77054', city: 'Houston', state: 'TX' },
  { zipCode: '77055', city: 'Houston', state: 'TX' },
  { zipCode: '77056', city: 'Houston', state: 'TX' },
  { zipCode: '77057', city: 'Houston', state: 'TX' },
  { zipCode: '77058', city: 'Houston', state: 'TX' },
  { zipCode: '77059', city: 'Houston', state: 'TX' },
  { zipCode: '77060', city: 'Houston', state: 'TX' },
  { zipCode: '77061', city: 'Houston', state: 'TX' },
  { zipCode: '77062', city: 'Houston', state: 'TX' },
  { zipCode: '77063', city: 'Houston', state: 'TX' },
  { zipCode: '77064', city: 'Houston', state: 'TX' },
  { zipCode: '77065', city: 'Houston', state: 'TX' },
  { zipCode: '77066', city: 'Houston', state: 'TX' },
  { zipCode: '77067', city: 'Houston', state: 'TX' },
  { zipCode: '77068', city: 'Houston', state: 'TX' },
  { zipCode: '77069', city: 'Houston', state: 'TX' },
  { zipCode: '77070', city: 'Houston', state: 'TX' },
  { zipCode: '77071', city: 'Houston', state: 'TX' },
  { zipCode: '77072', city: 'Houston', state: 'TX' },
  { zipCode: '77073', city: 'Houston', state: 'TX' },
  { zipCode: '77074', city: 'Houston', state: 'TX' },
  { zipCode: '77075', city: 'Houston', state: 'TX' },
  { zipCode: '77076', city: 'Houston', state: 'TX' },
  { zipCode: '77077', city: 'Houston', state: 'TX' },
  { zipCode: '77078', city: 'Houston', state: 'TX' },
  { zipCode: '77079', city: 'Houston', state: 'TX' },
  { zipCode: '77080', city: 'Houston', state: 'TX' },
  { zipCode: '77081', city: 'Houston', state: 'TX' },
  { zipCode: '77082', city: 'Houston', state: 'TX' },
  { zipCode: '77083', city: 'Houston', state: 'TX' },
  { zipCode: '77084', city: 'Houston', state: 'TX' },
  { zipCode: '77085', city: 'Houston', state: 'TX' },
  { zipCode: '77086', city: 'Houston', state: 'TX' },
  { zipCode: '77087', city: 'Houston', state: 'TX' },
  { zipCode: '77088', city: 'Houston', state: 'TX' },
  { zipCode: '77089', city: 'Houston', state: 'TX' },
  { zipCode: '77090', city: 'Houston', state: 'TX' },
  { zipCode: '77091', city: 'Houston', state: 'TX' },
  { zipCode: '77092', city: 'Houston', state: 'TX' },
  { zipCode: '77093', city: 'Houston', state: 'TX' },
  { zipCode: '77094', city: 'Houston', state: 'TX' },
  { zipCode: '77095', city: 'Houston', state: 'TX' },
  { zipCode: '77096', city: 'Houston', state: 'TX' },
  { zipCode: '77098', city: 'Houston', state: 'TX' },
  { zipCode: '77099', city: 'Houston', state: 'TX' },
  { zipCode: '33101', city: 'Miami', state: 'FL' },
  { zipCode: '33102', city: 'Miami', state: 'FL' },
  { zipCode: '33109', city: 'Miami', state: 'FL' },
  { zipCode: '33111', city: 'Miami', state: 'FL' },
  { zipCode: '33112', city: 'Miami', state: 'FL' },
  { zipCode: '33114', city: 'Miami', state: 'FL' },
  { zipCode: '33116', city: 'Miami', state: 'FL' },
  { zipCode: '33119', city: 'Miami', state: 'FL' },
  { zipCode: '33122', city: 'Miami', state: 'FL' },
  { zipCode: '33124', city: 'Miami', state: 'FL' },
  { zipCode: '33125', city: 'Miami', state: 'FL' },
  { zipCode: '33126', city: 'Miami', state: 'FL' },
  { zipCode: '33127', city: 'Miami', state: 'FL' },
  { zipCode: '33128', city: 'Miami', state: 'FL' },
  { zipCode: '33129', city: 'Miami', state: 'FL' },
  { zipCode: '33130', city: 'Miami', state: 'FL' },
  { zipCode: '33131', city: 'Miami', state: 'FL' },
  { zipCode: '33132', city: 'Miami', state: 'FL' },
  { zipCode: '33133', city: 'Miami', state: 'FL' },
  { zipCode: '33134', city: 'Miami', state: 'FL' },
  { zipCode: '33135', city: 'Miami', state: 'FL' },
  { zipCode: '33136', city: 'Miami', state: 'FL' },
  { zipCode: '33137', city: 'Miami', state: 'FL' },
  { zipCode: '33138', city: 'Miami', state: 'FL' },
  { zipCode: '33139', city: 'Miami', state: 'FL' },
  { zipCode: '33140', city: 'Miami', state: 'FL' },
  { zipCode: '33141', city: 'Miami', state: 'FL' },
  { zipCode: '33142', city: 'Miami', state: 'FL' },
  { zipCode: '33143', city: 'Miami', state: 'FL' },
  { zipCode: '33144', city: 'Miami', state: 'FL' },
  { zipCode: '33145', city: 'Miami', state: 'FL' },
  { zipCode: '33146', city: 'Miami', state: 'FL' },
  { zipCode: '33147', city: 'Miami', state: 'FL' },
  { zipCode: '33149', city: 'Miami', state: 'FL' },
  { zipCode: '33150', city: 'Miami', state: 'FL' },
  { zipCode: '33154', city: 'Miami', state: 'FL' },
  { zipCode: '33155', city: 'Miami', state: 'FL' },
  { zipCode: '33156', city: 'Miami', state: 'FL' },
  { zipCode: '33157', city: 'Miami', state: 'FL' },
  { zipCode: '33158', city: 'Miami', state: 'FL' },
  { zipCode: '33161', city: 'Miami', state: 'FL' },
  { zipCode: '33162', city: 'Miami', state: 'FL' },
  { zipCode: '33163', city: 'Miami', state: 'FL' },
  { zipCode: '33164', city: 'Miami', state: 'FL' },
  { zipCode: '33165', city: 'Miami', state: 'FL' },
  { zipCode: '33166', city: 'Miami', state: 'FL' },
  { zipCode: '33167', city: 'Miami', state: 'FL' },
  { zipCode: '33168', city: 'Miami', state: 'FL' },
  { zipCode: '33169', city: 'Miami', state: 'FL' },
  { zipCode: '33170', city: 'Miami', state: 'FL' },
  { zipCode: '33172', city: 'Miami', state: 'FL' },
  { zipCode: '33173', city: 'Miami', state: 'FL' },
  { zipCode: '33174', city: 'Miami', state: 'FL' },
  { zipCode: '33175', city: 'Miami', state: 'FL' },
  { zipCode: '33176', city: 'Miami', state: 'FL' },
  { zipCode: '33177', city: 'Miami', state: 'FL' },
  { zipCode: '33178', city: 'Miami', state: 'FL' },
  { zipCode: '33179', city: 'Miami', state: 'FL' },
  { zipCode: '33180', city: 'Miami', state: 'FL' },
  { zipCode: '33181', city: 'Miami', state: 'FL' },
  { zipCode: '33182', city: 'Miami', state: 'FL' },
  { zipCode: '33183', city: 'Miami', state: 'FL' },
  { zipCode: '33184', city: 'Miami', state: 'FL' },
  { zipCode: '33185', city: 'Miami', state: 'FL' },
  { zipCode: '33186', city: 'Miami', state: 'FL' },
  { zipCode: '33187', city: 'Miami', state: 'FL' },
  { zipCode: '33188', city: 'Miami', state: 'FL' },
  { zipCode: '33189', city: 'Miami', state: 'FL' },
  { zipCode: '33190', city: 'Miami', state: 'FL' },
  { zipCode: '33193', city: 'Miami', state: 'FL' },
  { zipCode: '33194', city: 'Miami', state: 'FL' },
  { zipCode: '33196', city: 'Miami', state: 'FL' },
  { zipCode: '33199', city: 'Miami', state: 'FL' },
  { zipCode: '85001', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85002', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85003', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85004', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85005', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85006', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85007', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85008', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85009', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85010', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85011', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85012', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85013', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85014', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85015', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85016', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85017', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85018', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85019', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85020', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85021', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85022', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85023', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85024', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85025', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85026', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85027', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85028', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85029', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85030', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85031', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85032', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85033', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85034', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85035', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85036', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85037', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85038', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85039', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85040', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85041', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85042', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85043', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85044', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85045', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85046', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85048', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85050', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85051', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85053', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85054', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85083', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85085', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85086', city: 'Phoenix', state: 'AZ' },
  { zipCode: '85087', city: 'Phoenix', state: 'AZ' },
].sort((a, b) => a.zipCode.localeCompare(b.zipCode));

export default function NewTerritoryPage() {
  const [name, setName] = useState('');
  const [uniqueId, setUniqueId] = useState('');
  const [region, setRegion] = useState('');
  const [doingBusinessAs, setDoingBusinessAs] = useState('');
  const [status, setStatus] = useState('Active');
  const [territoryOwner, setTerritoryOwner] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [territoryManager, setTerritoryManager] = useState('');
  const [email, setEmail] = useState('');
  const [mapAddress, setMapAddress] = useState('');
  const [zipCodes, setZipCodes] = useState<Array<{id: string, zipCode: string, city: string, state: string}>>([]);
  const [selectedZipCode, setSelectedZipCode] = useState('');
  const [zipSearchQuery, setZipSearchQuery] = useState('');
  const [showZipDropdown, setShowZipDropdown] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const jwt = typeof window !== 'undefined' ? localStorage.getItem('jwt') : '';
  const baseUrl = process.env.NEXT_PUBLIC_API || 'http://localhost:4000';

  // Filter zip codes based on search query
  const filteredZipCodes = MASTER_ZIP_CODES.filter(zipData => 
    zipData.zipCode.toLowerCase().includes(zipSearchQuery.toLowerCase()) ||
    zipData.city.toLowerCase().includes(zipSearchQuery.toLowerCase()) ||
    zipData.state.toLowerCase().includes(zipSearchQuery.toLowerCase())
  ).slice(0, 50); // Limit to 50 results for performance

  const addZipCode = (zipData?: typeof MASTER_ZIP_CODES[0]) => {
    const zipToAdd = zipData || MASTER_ZIP_CODES.find(z => z.zipCode === selectedZipCode);
    if (!zipToAdd) return;
    
    // Check if zip code already exists
    const exists = zipCodes.some(z => z.zipCode === zipToAdd.zipCode);
    if (exists) {
      setError('This zip code is already added to the territory');
      return;
    }

    const newZipCode = {
      id: Date.now().toString(),
      zipCode: zipToAdd.zipCode,
      city: zipToAdd.city,
      state: zipToAdd.state
    };
    setZipCodes([...zipCodes, newZipCode]);
    setSelectedZipCode('');
    setZipSearchQuery('');
    setShowZipDropdown(false);
    setError('');
  };

  const removeZipCode = (id: string) => {
    setZipCodes(zipCodes.filter(zc => zc.id !== id));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!name) return setError('Territory Name is required');
    setSaving(true);
    try {
      const resp = await axios.post(`${baseUrl}/territories`, {
        name,
        uniqueId: uniqueId || undefined,
        region: region || undefined,
        doingBusinessAs: doingBusinessAs || undefined,
        status,
        territoryOwner: territoryOwner || undefined,
        mobile: mobile || undefined,
        address: address || undefined,
        territoryManager: territoryManager || undefined,
        email: email || undefined,
        mapAddress: mapAddress || undefined,
        zipCodes: zipCodes.map(zc => zc.zipCode),
      }, { headers: { Authorization: `Bearer ${jwt}` }});
      setMessage('Territory created successfully');
      setTimeout(()=> router.push('/territories'), 1500);
      return resp.data;
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to create territory');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '700', color: '#1a202c' }}>New CRM Territory</h1>
          {!saving && <span style={{ padding: '4px 12px', backgroundColor: '#fef5e7', border: '1px solid #f6ad55', color: '#c05621', borderRadius: 999, fontSize: 12, fontWeight: 600 }}>Not Saved</span>}
        </div>
        <button type="submit" form="territory-form" disabled={saving} style={{ padding: '12px 24px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 14 }}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      {error && <div style={{ background: '#fed7d7', border: '1px solid #fc8181', padding: 12, borderRadius: 8, color: '#c53030', marginBottom: 16 }}>{error}</div>}
      {message && <div style={{ background: '#c6f6d5', border: '1px solid #68d391', padding: 12, borderRadius: 8, color: '#22543d', marginBottom: 16 }}>{message}</div>}

      <form id="territory-form" onSubmit={submit} style={{ background: '#fff', padding: 24, borderRadius: 12, border: '1px solid #e2e8f0', maxWidth: 1200 }}>
        {/* Territory Details Section */}
        <h3 style={{ marginTop: 0, marginBottom: 20, fontSize: 18, fontWeight: 600, color: '#2d3748' }}>Territory Details</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Territory Name *</label>
            <input 
              value={name} 
              onChange={(e)=>setName(e.target.value)} 
              required 
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: name && name.length < 3 ? '1px solid #fc8181' : '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }} 
            />
            {name && name.length < 3 && <p style={{ color: '#e53e3e', fontSize: 12, margin: '4px 0 0' }}>Minimum 3 characters required</p>}
          </div>
          
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Doing Business As?</label>
            <input 
              value={doingBusinessAs} 
              onChange={(e)=>setDoingBusinessAs(e.target.value)} 
              placeholder="e.g. Fastest Lab of Modesto"
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }} 
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Status</label>
            <select 
              value={status} 
              onChange={(e)=>setStatus(e.target.value)} 
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Territory Owner</label>
            <input 
              value={territoryOwner} 
              onChange={(e)=>setTerritoryOwner(e.target.value)} 
              placeholder="e.g. Navi Labs Pvt. Ltd."
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }} 
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Mobile</label>
            <input 
              value={mobile} 
              onChange={(e)=>setMobile(e.target.value)} 
              placeholder="e.g. 456789098765"
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }} 
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Address</label>
            <input 
              value={address} 
              onChange={(e)=>setAddress(e.target.value)} 
              placeholder="e.g. vill. 1233 7th street 043"
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }} 
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Territory Manager</label>
            <input 
              value={territoryManager} 
              onChange={(e)=>setTerritoryManager(e.target.value)} 
              placeholder="e.g. nomeshwer@ommnomi.in"
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }} 
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Email</label>
            <input 
              type="email"
              value={email} 
              onChange={(e)=>setEmail(e.target.value)} 
              placeholder="e.g. mail@example.com"
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }} 
            />
          </div>
          
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 8, color: '#2d3748' }}>Map Address</label>
            <input 
              value={mapAddress} 
              onChange={(e)=>setMapAddress(e.target.value)} 
              placeholder="e.g. https://maps.google.com/77o33o3"
              style={{ 
                width: '100%', 
                padding: '12px 16px', 
                border: '1px solid #e2e8f0', 
                borderRadius: 8, 
                fontSize: 14,
                backgroundColor: '#f7fafc'
              }} 
            />
          </div>
        </div>

        {/* Assigned Zip Codes Section */}
        <div style={{ 
          marginTop: '40px',
          paddingBottom: '24px',
          borderBottom: '2px solid #f3f4f6'
        }}>
          <h3 style={{ 
            marginBottom: '24px', 
            fontSize: '20px', 
            fontWeight: '700', 
            color: '#1f2937',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#f59e0b',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '16px'
            }}>📮</span>
            Assigned Zip Codes
          </h3>
          
          <div style={{ 
            border: '2px solid #e5e7eb', 
            borderRadius: '16px', 
            overflow: 'hidden', 
            marginBottom: '24px',
            backgroundColor: '#fff',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '60px 1fr 1fr 1fr 80px', 
              backgroundColor: '#f8fafc', 
              padding: '16px 20px', 
              borderBottom: '2px solid #e5e7eb', 
              fontWeight: '700', 
              fontSize: '14px', 
              color: '#374151' 
            }}>
              <div>No.</div>
              <div>Zip Code *</div>
              <div>City</div>
              <div>State</div>
              <div style={{ textAlign: 'center' }}>Actions</div>
            </div>
            
            {zipCodes.map((zipCode, index) => (
              <div key={zipCode.id} style={{ 
                display: 'grid', 
                gridTemplateColumns: '60px 1fr 1fr 1fr 80px', 
                padding: '16px 20px', 
                borderBottom: '1px solid #f3f4f6', 
                alignItems: 'center',
                backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa'
              }}>
                <div style={{ 
                  fontWeight: '600', 
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  {index + 1}
                </div>
                <div style={{ 
                  fontWeight: '600', 
                  color: '#1f2937',
                  fontSize: '14px'
                }}>
                  {zipCode.zipCode}
                </div>
                <div style={{ 
                  color: '#4b5563',
                  fontSize: '14px'
                }}>
                  {zipCode.city}
                </div>
                <div style={{ 
                  color: '#4b5563',
                  fontSize: '14px'
                }}>
                  {zipCode.state}
                </div>
                <div style={{ textAlign: 'center' }}>
                  <button
                    type="button"
                    onClick={() => removeZipCode(zipCode.id)}
                    style={{
                      width: '32px',
                      height: '32px',
                      background: '#fee2e2',
                      border: '2px solid #fecaca',
                      color: '#dc2626',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: '600',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#fecaca';
                      e.currentTarget.style.borderColor = '#f87171';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#fee2e2';
                      e.currentTarget.style.borderColor = '#fecaca';
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
            
            {zipCodes.length === 0 && (
              <div style={{
                padding: '40px 20px',
                textAlign: 'center',
                color: '#6b7280',
                fontSize: '14px'
              }}>
                No zip codes assigned yet. Select a zip code from the dropdown to get started.
              </div>
            )}
          </div>
          
            <div style={{ 
              display: 'flex', 
              gap: '16px', 
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              position: 'relative'
            }}>
              <div style={{ flex: '1', minWidth: '300px', position: 'relative' }}>
                {/* Search Input */}
                <input
                  type="text"
                  placeholder="Type to search zip codes (e.g., 10001 or New York)"
                  value={zipSearchQuery}
                  onChange={(e) => {
                    setZipSearchQuery(e.target.value);
                    setShowZipDropdown(true);
                  }}
                  onFocus={(e) => {
                    setShowZipDropdown(true);
                    e.target.style.borderColor = '#f59e0b';
                    e.target.style.backgroundColor = '#fff';
                    e.target.style.boxShadow = '0 0 0 3px rgba(245, 158, 11, 0.1)';
                  }}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '15px',
                    backgroundColor: '#fafafa',
                    transition: 'all 0.2s ease',
                    boxSizing: 'border-box'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.backgroundColor = '#fafafa';
                    e.target.style.boxShadow = 'none';
                    // Delay hiding dropdown to allow clicks
                    setTimeout(() => setShowZipDropdown(false), 200);
                  }}
                />
                
                {/* Searchable Dropdown */}
                {showZipDropdown && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: '#fff',
                    border: '2px solid #f59e0b',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                    zIndex: 1000,
                    maxHeight: '300px',
                    overflowY: 'auto',
                    marginTop: '4px'
                  }}>
                    {filteredZipCodes.length > 0 ? (
                      filteredZipCodes.map(zipData => (
                        <div
                          key={zipData.zipCode}
                          onClick={() => addZipCode(zipData)}
                          style={{
                            padding: '12px 16px',
                            cursor: 'pointer',
                            borderBottom: '1px solid #f3f4f6',
                            transition: 'background-color 0.2s ease',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#fef3c7';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#fff';
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: '600', color: '#1f2937' }}>
                              {zipData.zipCode}
                            </div>
                            <div style={{ fontSize: '13px', color: '#6b7280' }}>
                              {zipData.city}, {zipData.state}
                            </div>
                          </div>
                          <div style={{
                            fontSize: '12px',
                            color: '#f59e0b',
                            fontWeight: '600'
                          }}>
                            Click to Add
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{
                        padding: '20px 16px',
                        textAlign: 'center',
                        color: '#6b7280',
                        fontSize: '14px'
                      }}>
                        {zipSearchQuery ? 'No zip codes found matching your search' : 'Start typing to search zip codes'}
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <button
                type="button"
                onClick={() => setShowZipDropdown(!showZipDropdown)}
                style={{
                  padding: '14px 24px',
                  backgroundColor: '#f59e0b',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 4px rgba(245, 158, 11, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#d97706';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 8px rgba(245, 158, 11, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#f59e0b';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 4px rgba(245, 158, 11, 0.2)';
                }}
              >
                🔍 {showZipDropdown ? 'Hide' : 'Browse'} All Zip Codes
              </button>
            </div>
          
          {selectedZipCode && zipCodes.some(zc => zc.zipCode === selectedZipCode) && (
            <div style={{
              marginTop: '12px',
              padding: '12px 16px',
              backgroundColor: '#fef3c7',
              border: '2px solid #fbbf24',
              borderRadius: '8px',
              color: '#92400e',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              ⚠️ This zip code has already been added to the territory.
            </div>
          )}
        </div>
      </form>
    </div>
  );
}


