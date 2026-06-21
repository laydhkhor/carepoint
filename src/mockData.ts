import { Doctor, Appointment } from './types';

export const DOCTORS: Doctor[] = [
  {
    id: 'dr_pramanik',
    name: 'Dr. Krishnendu Pramanik (ডাঃ কৃষ্ণেন্দু প্রামানিক)',
    nameEn: 'Dr. Krishnendu Pramanik',
    nameBn: 'ডাঃ কৃষ্ণেন্দু প্রামানিক',
    specialty: 'General Physician & Diabetologist',
    degree: 'MBBS, MD (Medicine), CCEBDM (Diabetology)',
    experience: 'Diabetes, High Blood Pressure, and Thyroid Specialist; Medicine & Tropical Infectious Disease Specialist',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXw7c0qQJC2Iu-v-s6NiBNFtLgsJG2Rj_H2fioPE_DsnS8YgPuOsqhUh3WIBFhSRAlnPbHLiCGv5n6M3MejgE4_LS180VpZHXZXensnJottxrNRvxri_L4a8PrF-sV7LSqhbUeacfhfwG5zZ8pLLB9MgeBT2kwOjviqpLs9iKsk2E72zUHXKsNa5xEuJ_7J-Y7nOzdoUd9mnxek1Y8nIh4lzJcm6mln2ZUV6WKfZg08El9CZkkpSE5vqgW1IiGcCq31uEIo2GDNCFj',
    availableTime: 'Every Tuesday at 3:30 PM (প্রতি মঙ্গলবার বিকেল ৩.৩০ টায়)',
    availableTimeEn: 'Every Tuesday at 3:30 PM',
    availableTimeBn: 'প্রতি মঙ্গলবার বিকেল ৩.৩০ টায়',
    status: 'available'
  },
  {
    id: 'dr_nandi',
    name: 'Dr. Sanchari Nandi (ডাঃ সঞ্চারী নন্দী)',
    nameEn: 'Dr. Sanchari Nandi',
    nameBn: 'ডাঃ সঞ্চারী নন্দী',
    specialty: 'ENT and Head-Neck Specialist & Surgeon',
    degree: 'M.B.B.S, MS ENT (AIIMS), MRCS ENT (UK), DNB ORL, MNAMS, Fellow European Board of ORL-HNS',
    experience: 'Fellowship in Cochlear Implant Surgery (Mumbai). Ear, Nose, Throat & Head-Neck Surgeon',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASjNvX9pu1D60Y9o25GQ1H_mASkX9jz9pHt_pJ9axsAvWW24GIiTO4UrnixowDdnlk_vo4oSQNSqEjj50utHJPVGcBUIOKwG7YJ4eCNxw45q-nJBg24v0JZPfbL42u_mHR0e_BNSTR4EG6BWHqLwaVvDwksMl-b1wGEhESjgp8zDD6xtcQgdGl5KWwlllbV0d_5qHc9djcOg-J-1ECGF66G4Q9_SzuYEbwMs1Qfh2bjjrgZuSbC9I1n7gsLI-1cFwAzxKgf_ZlA4tS',
    availableTime: 'Every Friday at 3:30 PM (প্রতি শুক্রবার বিকেল ৩.৩০ টায়)',
    availableTimeEn: 'Every Friday at 3:30 PM',
    availableTimeBn: 'প্রতি শুক্রবার বিকেল ৩.৩০ টায়',
    status: 'available'
  },
  {
    id: 'dr_jain',
    name: 'Dr. Sonal Jain (ডাঃ সোナル জৈন)',
    nameEn: 'Dr. Sonal Jain',
    nameBn: 'ডাঃ সোনাল জৈন',
    specialty: 'Dermatology & Venereology Specialist',
    degree: 'M.B.B.S., M.D. (Skin & VD), DNB (DVL), Fellowship in Dermatosurgery & Hair Transplantation',
    experience: 'Skin, Acne, Allergy, Eczema, Psoriasis, Fungal Infection, Hair Fall, Dandruff, Cosmetic & Laser Treatment',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQiWzAQlyjDu0rZc8jIUbGLvUe9icIg0ROXfmRYAvW5VnU0TXZkaDQM7ynn2z1rp0hHjaXNiM0f--hHV9pIcbITb-3hakBQHhDhewXC_1gIKKu585AGHBwAAGFlFvxm_jx1sg10N9n6jVnbw3-tcrL2h9MR0FdGewICb6i6jpCyb5Rq6jg5iDGDNIvF3TMi_fuEDlPu7CQhp1h1ecmEeiatwpH9tRS4imbj9i1dSOyDJCXajZ-F9rZi0P2G0x_KeK4CZ8CrN6TFZyM',
    availableTime: 'Every Friday at 9:00 AM (প্রতি শুক্রবার সকাল ৯টায়)',
    availableTimeEn: 'Every Friday at 9:00 AM',
    availableTimeBn: 'প্রতি শুক্রবার সকাল ৯টায়',
    status: 'available'
  },
  {
    id: 'dr_khalua',
    name: 'Dr. Tufan Khaluya (ডাঃ তুফান খালুয়া)',
    nameEn: 'Dr. Tufan Khaluya',
    nameBn: 'ডাঃ তুফান খালুয়া',
    specialty: 'Gynecology, Obstetrics & Infertility Specialist',
    degree: 'MBBS (Cal), MS (GYNAE)',
    experience: 'Senior Consultant Specialist in Gynecology, Obstetrics & Infertility',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4VJem3J7U6FrySNACxQjS8_4LIfIVksjDfu8-jPhlylEs2yaNw4iLJL9ImVT83lfXVx6tdwS6SIx2LZvrAcqpJ46aNEDdU9SaUA0KcCB-LRDz_2F1ypSWeDYIyYHFjbZdMaI6-cIv5YisZS-2GMUSXIUPZ6Yq_aUAAAuoN-JwrxE50SU3YvquzeuE7h-CnLPjc5bSw2QCEe91h9S3jGL2KPxnIf9ZzjH3w4NwiUkJTqTQK9lgf5MZoXgGuMJuWuQAca1ZuBMqw2uV',
    availableTime: 'Every Saturday at 4:30 PM (প্রতি শনিবার বিকেল ৪.৩০ টায়)',
    availableTimeEn: 'Every Saturday at 4:30 PM',
    availableTimeBn: 'প্রতি শনিবার বিকেল ৪.৩০ টায়',
    status: 'available'
  },
  {
    id: 'dr_sau',
    name: 'Dr. Chiranjit Sau (ডাঃ চিরঞ্জিৎ সাউ)',
    nameEn: 'Dr. Chiranjit Sau',
    nameBn: 'ডাঃ চিরঞ্জিৎ সাউ',
    specialty: 'General Physician',
    degree: 'M.B.B.S. (Cal) Hons. (Community Medicine)',
    experience: 'NRS Medical College & Hospital, Kolkata (Ex-House Staff)',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC21cfmeVoQ2zRnpT8f6i8rtJqusUw-37TFdjA8fyfFhIodk4sp4mQc2wJc1AVtMl4WlvCVWd6d9XCRlsgRjDmCqm2tkaLT7HiGbBwqep-Rxn6q3RAHAMRwfXqagyXZuZRGJvUb9duzP2DP5-N7RDFH2wyo5wK8rFeVDmTN6K3dR0kcLE7n_i9_Bmoxg47S3-IKvnWX5rpxJkHTGK81JC_ykaSX1vAyKex36pQGpmrS83nyHoT0qPUVSA9q8YHf12sIHHs4Bgk96lDA',
    availableTime: 'Every Day (চেম্বার - প্রতিদিন)',
    availableTimeEn: 'Every Day',
    availableTimeBn: 'চেম্বার - প্রতিদিন',
    status: 'available'
  },
  {
    id: 'dr_patnaik',
    name: 'Dr. Pritam Patnaik (ডাঃ প্রীতম পট্টনায়ক)',
    nameEn: 'Dr. Pritam Patnaik',
    nameBn: 'ডাঃ প্রীতম পট্টনায়ক',
    specialty: 'General Physician',
    degree: 'M.B.B.S. (WBUHS)',
    experience: 'R.G. Kar Medical College & Hospital, Kolkata (Ex-House Staff, General Medicine & General Emergency Dept)',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwCz7Sj8KE-FrNBN3hp7U0FVsW7-49HMZfFub7Kpfp5KF7IPbc-LCS-fZrZUnvuHm_MtobEA25Mm6sCi6y-YivAcSsMtQKcNCy_pl_E1uq7XRJqYx0iRXQTntwwZU_KCfcgyuU5d-5VY3UJBiDDtfLpRE9Fh8rHtK9thbr6zRyFpH2Bc_wRZiBwFfH6Fvh2G-TTezu8Msg6D11e4pPZ_UU2iBpFKthCqzX4YJMY44ovG8Va_RsqZJO6_PRzkdxdQZvwoM7Rc-urjfA',
    availableTime: 'Every Day (চেম্বার - প্রতিদিন)',
    availableTimeEn: 'Every Day',
    availableTimeBn: 'চেম্বার - প্রতিদিন',
    status: 'available'
  }
];

export const ON_DUTY_DOCTORS: Doctor[] = [
  {
    id: 'dr_gupta',
    name: 'Dr. A. Gupta',
    specialty: 'Cardiology • Room 102',
    degree: 'MBBS, MD',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOOt63UcWTulJ3f2HKMt9tKPf10n4XSMZckBve8IINalEzHGEduwBD5swYooaz3hmQLavHuEYrHTAljb68QuJ5H9TBex0p00L3ElrLBZcVLUBk2d_fFR515gibBYcJiYfJF-cucNqTqYczSKreO3aP6m-ie7YTxrWG0M8-go_LQkIxfRtYizVVcBI90Ydu4-NlbhL0IRLvzrXjRhCfMbjuWfBT_qlRpM6Gqe78v0MhPKT4sCbx16u6dUHT42_gR-1ZEVe2v_2niYB1',
    status: 'available'
  },
  {
    id: 'dr_das',
    name: 'Dr. S. Das',
    specialty: 'Pediatrics • Room 205',
    degree: 'MBBS, DCH',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsQMnjmVjsPApXnREYhjJeS_scBvrfHQx1wUndGPo68eGVKHR8yWAbVpd0IosEt6Xr21ug48Y-oCCVKPUilpe4hKTBqEtmunAcPItHJkqjaL_8gl_BcGV_JU2rdzUqYjRft0j_NqSs5pXOoH5KU1gm1D9NeelOHdh_e-8vPgidfnhcKUmhu0YnKq74SiGOq3u1V5EnPEYmdfkaA_IDqviZdcBYJXDfcLxJcopLVZwQOY2vaUsFUZlTEdmZCXpV73YDMS7ygySFSXUn',
    status: 'available'
  },
  {
    id: 'dr_roy',
    name: 'Dr. N. Roy',
    specialty: 'Orthopedics • On Break',
    degree: 'MBBS, MS',
    avatar: '',
    status: 'on_break'
  },
  {
    id: 'dr_banerjee',
    name: 'Dr. S. Banerjee',
    specialty: 'Cardiologist',
    degree: 'MBBS, MD',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAup8Zo299EjVtYb3w4ebooxUi_pKf0qKxVNdlqgZkQ7rf-jK49kVWlcGLkrrkQYD1CddyYUcU8cfHYjDmxZABYOFb7OzGej4B6QY9ZnjjH3f3vlEJuR-c2-IIf_PUURu32jXWGfaff9RzlkIlUdjQXVGDZkNHiQgdUOldYco63PdZwedevtxLPjSF5Da4aq2MQpwNpKGvqw0QZUGisai6FGLaILoEobriL8jQMS_2F3pzND4uNsSlOC8IEOYx9Dx1_ssas5Y8XnsxG',
    status: 'available'
  },
  {
    id: 'dr_chatterjee',
    name: 'Dr. P. Chatterjee',
    specialty: 'Pediatrics',
    degree: 'MBBS, DCH',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKDevTnE3v3B99cD7XgqWgT5Nk_SPY43p3bzWqbHtwSXM9kBzl_k4H5x4eOAsX-8c2s2eW7nNIYDMixlGzgtFvhYL3fGSMijiWrMHqUjYv-ofZqqo917aOKYpGmK3ub4oUKB47Dc8sFcry4xzCiu_gPGiQuvoOVmjhdyYLfnJp0CTrqWVqSebjfMrsabAQgddZQCI_bY0AjCZ-l29JszOvPFj6w9sf538sdDwcIQ8m-SOhTLHQoX3ixcsNYUsgN-8U2zihcRKT5efi',
    status: 'available'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    patientName: 'Rahul Sharma',
    patientInitials: 'RS',
    doctorName: 'Dr. A. Gupta (Cardiology)',
    time: '09:30 AM',
    status: 'Completed',
    specialty: 'Cardiology'
  },
  {
    id: '2',
    patientName: 'Priya Mukherjee',
    patientInitials: 'PM',
    doctorName: 'Dr. S. Das (Pediatrics)',
    time: '10:15 AM',
    status: 'In Progress',
    specialty: 'Pediatrics'
  },
  {
    id: '3',
    patientName: 'Amit Kumar',
    patientInitials: 'AK',
    doctorName: 'Dr. N. Roy (Orthopedics)',
    time: '11:00 AM',
    status: 'Pending',
    specialty: 'Orthopedics'
  },
  {
    id: '4',
    patientName: 'Sneha Bose',
    patientInitials: 'SB',
    doctorName: 'Dr. A. Gupta (Cardiology)',
    time: '11:30 AM',
    status: 'Pending',
    specialty: 'Cardiology'
  }
];

export const FAQS = [
  {
    question: 'How do I book an appointment?',
    answer: 'Currently, you can easily book an appointment using our "Book Appointment" form directly on this website, or via the quick Google Form integrations on our doctors\' profiles. Fill in your details, and our receptionist will contact you to confirm.'
  },
  {
    question: 'Where is the clinic located?',
    answer: 'Carepoint Polyclinic is located at High Road Chorasta, Nandakumar, Purba Medinipur, West Bengal. It is easily accessible by major local transport routes in the region.'
  },
  {
    question: 'Do you accept online payments?',
    answer: 'Yes! While appointment booking is confirmed for free, we accept cash, UPI, Google Pay, PhonePe, and all major cards at our clinic reception desk on the day of your visit.'
  }
];

export const REVIEWS = [
  {
    name: 'Amit K.',
    role: 'Patient',
    rating: 5,
    text: 'Very knowledgeable doctors and a smooth booking process. I visited Dr. Pramanik for my diabetes management and saw great improvement.',
    color: 'bg-primary-fixed text-primary',
    avatarInitial: 'A'
  },
  {
    name: 'Sneha D.',
    role: 'Patient',
    rating: 5,
    text: 'The clinic is very clean and the staff is extremely helpful. Finding a good ENT specialist was tough until I found Dr. Nandi here.',
    color: 'bg-secondary-container text-on-secondary-container',
    avatarInitial: 'S'
  },
  {
    name: 'Priyanka M.',
    role: 'Patient',
    rating: 4.5,
    text: 'Highly recommend Dr. Tufan for gynecological consultations. The privacy and professionalism maintained at Carepoint are commendable.',
    color: 'bg-tertiary-container text-on-tertiary-container',
    avatarInitial: 'P'
  }
];
