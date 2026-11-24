# Database ERD (live Supabase, public schema)

Generated from the live database. cards is the parent of every card-level table; offers is the parent of mcc_rules. rs_* research tables are standalone (tagged by bank). catalog_lists holds the dropdown lists; admin_users the admin allow-list; stats_* tables are cached counts.

```mermaid
erDiagram
  admin_users {
    text email PK
  }
  benefit_milestones {
    uuid id PK
    varchar card_id
    varchar slab_no
    varchar milestone_amount
    varchar milestone_period
    varchar milestone_benefit_value
    varchar milestone_benefit_type
    varchar milestone_benefit_comment
  }
  benefit_numeric_stats {
    varchar255 source_table PK
    varchar255 column_name PK
    numeric mean
    numeric median
    numeric mode
    numeric min
    numeric max
    bigint non_null_count
    timestamptz computed_at
  }
  benefit_partner_programs {
    uuid id PK
    varchar card_id
    varchar partner_no
    varchar partner_program
    varchar partner_ratio
    varchar partner_min_transfer
    varchar partner_transfer_time
  }
  card_benefits {
    varchar card_id PK
    varchar lounge_program
    varchar lounge_dom_visits
    varchar lounge_dom_period
    varchar lounge_dom_frequency
    varchar lounge_dom_criteria
    varchar lounge_int_visits
    varchar lounge_int_period
    varchar lounge_int_frequency
    varchar lounge_int_criteria
    varchar golf_courses
    varchar golf_rounds
    varchar golf_period
    varchar golf_notes
    varchar dining_partner
    varchar dining_discount_type
    varchar dining_max_discount
    varchar dining_frequency
    varchar dining_min_spend
    varchar dining_notes
    varchar movie_partner
    varchar movie_discount_type
    varchar movie_max_discount
    varchar movie_frequency
    varchar movie_ticket_limit
    varchar movie_days
    varchar movie_notes
    varchar spa_partner
    varchar spa_discount
    varchar spa_max_discount
    varchar spa_frequency
    varchar spa_notes
    varchar concierge_notes
    varchar ins_provider
    varchar ins_coverage
    varchar ins_policy_link
    varchar ins_travel
    varchar ins_purchase_protection
    varchar ins_personal_accident
    varchar ins_extended_warranty
    varchar ins_lost_card_liability
    varchar fee_waiver_spend
    varchar fee_waiver_period
    varchar fuel_rate
    varchar fuel_max_waiver
    varchar fuel_period
    varchar fuel_min_tx
    varchar fuel_max_tx
    varchar welcome_value
    varchar welcome_benefit_type
    varchar welcome_free_text
    timestamptz updated_at
  }
  cards {
    varchar50 card_id PK
    varchar255 instrument_type
    varchar255 issuer
    varchar255 product
    varchar255 network
    varchar255 sub_network
    varchar255 issuer_country
    varchar255 card_status
    date card_status_date
    varchar500 card_web_link
    varchar500 card_alt_link
    numeric spend_amount_per_reward_point
    varchar255 reward_point_conversion_rate
    numeric annual_percentage_rate_pct
    varchar255 billing_cycle_days
    varchar255 billing_statement_date
    varchar255 cobrand
    varchar255 reward_program
    int age_min
    int age_max
    int credit_score
    varchar255 employment_type
    numeric salary
    varchar255 product_type
    varchar255 nationality
    varchar255 fee_joining_type
    numeric fee_joining
    numeric fee_annual
    numeric fee_renewal
    numeric fee_waiver_spend
    varchar255 fee_waiver_period
    bool has_concierge_benefit
    bool has_dining_benefit
    bool has_golf_benefit
    bool has_movie_benefit
    bool has_spa_benefit
    bool has_insurance_benefit
    bool has_fees_benefit
    bool has_contactless_benefit
    bool has_token_enabled_benefit
    bool has_upi_supported_benefit
    bool has_welcome_benefit
    bool has_fee_waiver_benefit
    bool has_fuel_benefit
    bool has_lounge_benefit
    bool has_milestone_benefit
    bool has_partner_program_benefit
    bool has_airport_transfer_benefit
    bool has_travel_benefit
    bool has_hotel_benefit
    bool has_airline_benefit
    bool has_forex_benefit
    bool has_reward_points_benefit
    bool has_renewal_benefit_benefit
    bool has_shopping_benefit
    bool has_ott_benefit
    bool has_travel_insurance_benefit
    bool has_purchase_protection_benefit
    bool has_personal_accident_benefit
    bool has_roadside_assistance_benefit
    bool has_ltf_benefit
    bool has_status_benefits_benefit
    timestamptz created_at
    timestamptz updated_at
    text card_image_url
    text card_thumbnail_url
    numeric cash_advance_apr_pct
    numeric cash_advance_fee_pct
    numeric cash_advance_fee_min_amount
    int grace_period_min_days
    int grace_period_max_days
    numeric min_payment_due_pct
    varchar3 currency_code
    jsonb late_payment_fee_slabs
    numeric addon_card_fee
    int max_addon_cards
    numeric rp_cashback_value
    numeric rp_mile_value
    varchar100 rp_mile_name
    numeric rp_program_value
    varchar100 rp_program_name
    numeric earn_points_domestic
    numeric earn_points_international
    numeric spend_mile_rate
    varchar100 spend_mile_name
    numeric spend_program_rate
    varchar100 spend_program_name
  }
  catalog_lists {
    text table_name PK
    text column_name PK
    text value PK
    int sort
  }
  id_rename_map {
    varchar255 old_id PK
    varchar255 new_id
  }
  job_applications {
    uuid id PK
    timestamptz created_at
    text position
    bool is_internship
    text name
    text email
    text phone
    text experience
    text current_location
    text preferred_start_date
    text preferred_duration
    text internship_type
    text expected_stipend
    text current_ctc
    text expected_ctc
    text notice_period
    text github
    text linkedin
    text portfolio
    text message
    text resume_name
  }
  mcc_rules {
    uuid id PK
    varchar50 card_id FK
    varchar50 offer_id FK
    int mcc
    text inclusion
    text exclusion
    timestamptz created_at
  }
  offers {
    uuid id PK
    varchar50 card_id FK
    varchar50 offer_id
    varchar255 category
    varchar255 sub_category
    varchar255 reward_type
    varchar255 frequency
    varchar255 status
    varchar255 days
    varchar255 instance_period
    varchar255 person
    numeric min_transaction_amount
    numeric max_transaction_amount
    varchar255 max_benefit
    date start_date
    date end_date
    varchar500 weblink
    varchar255 payment_scope_type
    varchar255 payment_scope_value
    varchar255 rp_expiry
    varchar255 coupon_code
    varchar255 platform
    varchar255 custom_platform
    jsonb reward_fields
    timestamptz created_at
    timestamptz updated_at
    varchar255 reward_cap
    varchar255 rp_pointtype
    int max_redemptions_per_card
    int max_redemptions_per_user
    bool is_stackable
    bool is_channel_online
    bool is_channel_instore
  }
  rs_card_details {
    uuid id PK
    text card_variant
    text network_tier
    text segment
    text availability_status
    text eligibility_credit_limit
    text welcome_benefit
    text reward_structure
    text joining_annual_fee
    text other_verified_benefits
    text official_product_link
    text source_section
    timestamptz imported_at
    text bank
    text source_file
  }
  rs_card_fee {
    uuid id PK
    text card_variant
    text joining_fees
    text condition_for_waiver_of_joining_fees
    text spent_duration
    text annual_fee
    text condition_for_waiver_of_annual_fees_retail_spent
    text spent_duration_of_annual
    numeric maximum_monthly_fuel_surcharge_waiver_rs
    numeric maximum_annual_fuel_surcharge_waiver_rs
    text notes
    text source
    timestamptz imported_at
    text bank
    text source_file
  }
  rs_categorycondition {
    uuid id PK
    text category
    text condition
    timestamptz imported_at
    text bank
    text source_file
  }
  rs_clarifi_data {
    uuid id PK
    text product_id
    text product_code
    text name
    text issuer
    text type
    text benefits
    text clarifi_exclusions_rewards
    varchar3 agriculture_and_veterinary
    varchar3 alcohol_and_liquor_purchase
    varchar3 atm_cash_withdrawals
    varchar3 banking_and_credit_fees
    varchar3 b2b_business_and_professional_services
    varchar3 charitable_organizations
    varchar3 dining
    varchar3 education
    varchar3 emi_transactions
    varchar3 entertainment
    varchar3 financial_and_investment_services
    varchar3 fuel
    varchar3 gambling_and_gaming
    varchar3 gifts_novelties_and_vouchers
    varchar3 government_and_taxes
    varchar3 insurance
    varchar3 jewelry
    varchar3 miscellaneous_unclassified
    varchar3 railway_booking
    varchar3 rent_and_real_estate
    varchar3 retail_and_wholesale
    varchar3 telecom
    varchar3 tolls_and_bridges
    varchar3 transit_and_transportation
    varchar3 utilities
    varchar3 wallets_and_quasi_cash
    timestamptz imported_at
    text bank
    text source_file
  }
  rs_mcc {
    uuid id PK
    text card_variant
    text rule_type
    text category_merchant_type
    text mcc_code
    text treatment
    text condition_rule
    text source_section_clause
    text notes
    timestamptz imported_at
    text bank
    text source_file
  }
  rs_read_me {
    uuid id PK
    text topic
    text research_notes
    timestamptz imported_at
    text bank
    text source_file
  }
  rs_reward_calculations {
    uuid id PK
    text card_variant
    text calculation_type
    text earn_rate_rule
    text point_value
    text caps_category_conditions
    text welcome_bonus
    text redemption_fee_minimum
    text expiry_forfeiture
    text source_issue
    timestamptz imported_at
    text bank
    text source_file
  }
  rs_rewards_and_benefits {
    uuid id PK
    text card_variant
    text reward_type
    text base_earn_rate
    text accelerated_categories
    text point_value
    text welcome_activation
    text lounge_membership_benefits
    text milestone_fee_waiver
    text forex_fuel_conditions
    text insurance_golf_spa
    text source
    timestamptz imported_at
    text bank
    text source_file
  }
  rs_sources {
    uuid id PK
    text source_name
    text direct_url
    text source_type
    text cards_covered
    text use_verification_notes
    timestamptz imported_at
    text bank
    text source_file
  }
  stats_dirty {
    text source_table PK
  }
  wb_airline {
    uuid id PK
    varchar50 card_id FK
    varchar255 airline_partner
    varchar255 airline_program
    numeric discount_percent
    varchar255 miles_bonus
    varchar255 status_benefit
    varchar255 upgrade_benefit
    varchar255 eligible_routes
    varchar255 booking_channel
    varchar255 minimum_fare
    varchar255 maximum_discount
    timestamptz imported_at
  }
  wb_airport_transfer {
    uuid id PK
    varchar50 card_id FK
    varchar255 transfer_provider
    varchar255 transfer_type
    varchar255 free_transfers
    varchar255 transfer_frequency
    varchar255 meet_and_greet
    varchar255 meet_and_greet_count
    varchar255 meet_and_greet_frequency
    varchar255 eligible_airports
    varchar255 eligible_cities
    numeric minimum_spend
    varchar255 booking_channel
    varchar255 advance_booking
    varchar255 guest_policy
    timestamptz imported_at
    int annual_transfers_quota
    varchar100 city_coverage_type
  }
  wb_card_details {
    uuid id PK
    varchar card_id
    varchar instrument_type
    varchar issuer
    varchar product
    varchar network
    varchar sub_network
    varchar issuer_country
    varchar card_status
    varchar card_status_date
    varchar card_web_link
    varchar card_alt_link
    varchar card_spend_per_point
    varchar card_rp_conversion
    varchar apr
    varchar card_bill_cycle_duration
    varchar card_bill_date
    varchar cobrand
    varchar reward_program
    varchar age_min
    varchar age_max
    varchar credit_score
    varchar emp_type
    varchar salary
    varchar product_type
    varchar nationality
    varchar fee_joining_type
    varchar fee_joining
    varchar fee_annual
    varchar fee_renewal
    varchar fee_waiver_spend
    varchar fee_waiver_period
    varchar benefit_concierge
    varchar benefit_dining
    varchar benefit_golf
    varchar benefit_movie
    varchar benefit_spa
    varchar benefit_insurance
    varchar benefit_fees
    varchar benefit_contactless
    varchar benefit_token_enabled
    varchar benefit_upi_supported
    varchar benefit_welcome
    varchar benefit_fee_waiver
    varchar benefit_fuel
    varchar benefit_lounge
    varchar benefit_milestone
    varchar benefit_partner_program
    varchar benefit_airport_transfer
    varchar benefit_travel
    varchar benefit_hotel
    varchar benefit_airline
    varchar benefit_forex
    varchar benefit_reward_points
    varchar benefit_renewal_benefit
    varchar benefit_shopping
    varchar benefit_ott
    varchar benefit_travel_insurance
    varchar benefit_purchase_protection
    varchar benefit_personal_accident
    varchar benefit_roadside_assistance
    varchar benefit_ltf
    varchar benefit_status_benefits
    timestamptz imported_at
  }
  wb_concierge {
    uuid id PK
    varchar50 card_id FK
    varchar255 concierge_provider
    varchar255 service_categories
    varchar255 availability
    varchar255 operating_hours
    varchar255 booking_channel
    varchar255 international_support
    varchar255 premium_services
    numeric service_fee
    timestamptz imported_at
  }
  wb_dining {
    uuid id PK
    varchar50 card_id FK
    varchar255 dining_platform
    varchar255 dining_discount_value
    varchar255 dining_restaurant_mapping
    varchar255 dining_program
    varchar255 restaurant_name
    varchar255 restaurant_id
    numeric discount_percent
    numeric cashback_percent
    varchar255 minimum_bill
    varchar255 maximum_discount
    varchar255 eligible_days
    varchar255 meal_type
    varchar255 booking_platform
    varchar255 reservation_required
    varchar255 delivery_app
    varchar255 dine_in_only
    varchar255 tip_excluded
    varchar255 tax_excluded
    timestamptz imported_at
    numeric min_dining_bill_amount
    numeric max_dining_discount_amount
    varchar100 dining_membership_included
  }
  wb_fee_waiver {
    uuid id PK
    varchar50 card_id FK
    varchar255 fee_type
    numeric fee_amount
    numeric waiver_amount
    numeric waiver_threshold
    varchar255 waiver_period
    numeric qualifying_spend_definition
    text exclusions
    bool automatic_waiver
    varchar255 waiver_qualification_date
    varchar255 partial_waiver_allowed
    timestamptz imported_at
  }
  wb_fees {
    uuid id PK
    varchar50 card_id FK
    varchar255 card_name
    varchar255 issuer
    varchar255 network
    varchar255 sub_network
    varchar255 card_status
    varchar255 fee_type
    numeric fee_amount
    numeric fee_period
    varchar255 applicable_taxes
    numeric fee_waiver_eligible
    numeric fee_waiver_spend
    varchar255 fee_waiver_period
    text terms_and_conditions
    varchar255 source_official
    varchar255 source_secondary
    date start_date
    date end_date
    date card_status_date
    varchar255 co_brand
    varchar255 co_brand_name
    varchar255 status
    timestamptz imported_at
    numeric overlimit_fee_amount
    numeric overlimit_fee_pct
    numeric gst_tax_rate_pct
    numeric card_replacement_fee
  }
  wb_forex_international {
    uuid id PK
    varchar50 card_id FK
    varchar255 forex_ccy_markup
    varchar255 conversion_charge
    timestamptz imported_at
    numeric cross_border_assessment_pct
    numeric dynamic_currency_conversion_markup_pct
  }
  wb_fuel {
    uuid id PK
    varchar50 card_id FK
    varchar255 fuel_waiver_period
    numeric fuel_max_tx_count
    varchar255 fuel_count_period
    varchar255 fuel_surcharge_rate
    varchar255 waiver_rate
    varchar255 waiver_type
    varchar255 minimum_fuel_transaction
    varchar255 maximum_fuel_transaction
    varchar255 monthly_waiver_cap
    varchar255 annual_waiver_cap
    varchar255 eligible_fuel_stations
    varchar255 eligible_mccs
    varchar255 gst_reversal
    varchar255 gst_reversal_rate
    varchar255 fuel_reward_rate
    varchar255 net_effective_fuel_benefit
    timestamptz imported_at
    numeric monthly_waiver_cap_amount
    numeric min_fuel_txn_amount
    numeric max_fuel_txn_amount
    varchar100 eligible_fuel_outlets
  }
  wb_golf {
    uuid id PK
    varchar50 card_id FK
    varchar255 golf_benefit_type
    int free_rounds
    varchar255 round_frequency
    varchar255 golf_course
    varchar255 golf_course_network
    varchar255 lesson_available
    varchar255 lesson_count
    bool caddie_included
    varchar255 guest_allowed
    varchar255 booking_window
    varchar255 handicap_requirement
    numeric additional_round_fee
    timestamptz imported_at
    bool is_green_fee_included
    int annual_golf_lessons_quota
  }
  wb_hotel {
    uuid id PK
    varchar50 card_id FK
    varchar255 hotel_sub_benefits
    varchar255 hotel_partner
    varchar255 hotel_program
    numeric discount_percent
    varchar255 room_upgrade
    varchar255 complimentary_night
    bool breakfast_included
    varchar255 early_checkin
    varchar255 late_checkout
    varchar255 status_match
    varchar255 eligible_properties
    varchar255 blackout_dates
    timestamptz imported_at
  }
  wb_insurance_protection {
    uuid id PK
    varchar50 card_id FK
    varchar255 policy_type
    varchar255 insurer
    numeric coverage_amount
    varchar255 activation_trigger
    numeric minimum_spend
    numeric deductible
    numeric covered_items
    text exclusions
    varchar255 claim_process
    varchar255 claim_sla
    timestamptz imported_at
  }
  wb_lounge {
    uuid id PK
    varchar50 card_id FK
    varchar255 lounge_usage_type
    varchar255 lounge_type
    varchar255 access_type
    varchar255 domestic_international
    int visits_per_period
    varchar255 lounge_program
    varchar255 eligible_airports
    varchar255 eligible_terminals
    varchar255 network_requirement
    bool boarding_pass_required
    text cardholder_guest_rule
    numeric guest_fee
    numeric additional_visit_fee
    numeric spend_threshold
    varchar255 spend_lookback_period
    timestamptz imported_at
    int complimentary_guest_visits
    varchar50 spend_evaluation_basis
    varchar50 access_method
  }
  wb_ltf_lifetime_free {
    uuid id PK
    varchar50 card_id FK
    text notes
    timestamptz imported_at
  }
  wb_mcc {
    uuid id PK
    varchar card_id
    varchar offer_id
    varchar mcc
    varchar inclusion
    varchar exclusion
    timestamptz imported_at
  }
  wb_milestone {
    uuid id PK
    varchar50 card_id FK
    varchar255 milestone_id
    varchar255 milestone_period
    varchar255 milestone_tier
    numeric spend_from
    numeric spend_to
    varchar255 milestone_benefit_type
    varchar255 milestone_benefit_value
    varchar255 cumulative_or_incremental
    varchar255 milestone_reset
    varchar255 milestone_achievement_date
    varchar255 benefit_issuance_method
    text stacking_rule
    timestamptz imported_at
    varchar50 milestone_timeframe_type
    int reward_delivery_timeline_days
  }
  wb_movie {
    uuid id PK
    varchar50 card_id FK
    varchar255 movie_platform
    varchar255 ticket_benefit_type
    varchar255 free_tickets
    numeric discount_percent
    varchar255 ticket_cap
    numeric monthly_ticket_limit
    varchar255 monthly_benefit_cap
    numeric booking_fee
    varchar255 eligible_days
    varchar255 eligible_cinemas
    numeric minimum_spend
    timestamptz imported_at
    bool is_bogo_applicable
    numeric max_discount_per_ticket
    int monthly_ticket_quota
    varchar100 booking_platform
  }
  wb_offers {
    uuid id PK
    varchar card_id
    varchar offer_id
    varchar category
    varchar sub_category
    varchar reward_type
    varchar frequency
    varchar status
    varchar days
    varchar instance_period
    varchar person
    varchar min_tx
    varchar max_tx
    varchar max_benefit
    varchar reward_cap
    varchar start_date
    varchar end_date
    varchar weblink
    varchar payment_scope_type
    varchar payment_scope_value
    varchar rp_expiry
    varchar coupon_code
    varchar platform
    varchar custom_platform
    varchar rp_point_type
    varchar rp_calc
    varchar cb_type
    varchar cb_credit
    varchar cb_limit
    varchar cb_freq
    varchar id_partner
    varchar id_discount
    varchar id_paymode
    varchar id_max
    varchar vd_slab
    varchar vd_pct
    varchar vd_max
    varchar v_brand
    varchar v_type
    varchar v_value
    varchar v_delivery
    varchar am_airline
    varchar am_program
    varchar am_ratio
    varchar am_time
    varchar hp_chain
    varchar hp_program
    varchar hp_ratio
    varchar hp_time
    varchar c_program
    varchar c_type
    varchar c_conv
    varchar c_validity
    timestamptz imported_at
  }
  wb_ott_subscription {
    uuid id PK
    varchar50 card_id FK
    varchar255 platform
    varchar255 subscription_type
    varchar255 subscription_duration
    varchar255 subscription_value
    varchar255 monthly_value
    varchar255 annual_value
    varchar255 activation_method
    text renewal_rule
    numeric minimum_spend
    timestamptz imported_at
    varchar50 subscription_tier
    varchar255 renewal_spend_criteria
  }
  wb_partner_and_transfer {
    uuid id PK
    varchar50 card_id FK
    varchar255 redemption_mode
    varchar255 partner_name
    varchar255 conversion_ratio
    varchar255 minimum_transfer
    varchar255 transfer_increment
    numeric transfer_fee
    varchar255 transfer_time
    text notes
    timestamptz imported_at
  }
  wb_personal_accident {
    uuid id PK
    varchar50 card_id FK
    numeric accident_cover_amount
    varchar255 activation_condition
    varchar255 travel_requirement
    numeric coverage_duration
    text beneficiary_rule
    text exclusions
    timestamptz imported_at
  }
  wb_purchase_protection {
    uuid id PK
    varchar50 card_id FK
    numeric purchase_protection_amount
    numeric coverage_period_days
    varchar255 eligible_purchase_type
    varchar255 minimum_purchase_value
    numeric deductible
    varchar255 claim_window
    text exclusions
    timestamptz imported_at
  }
  wb_renewal_benefit {
    uuid id PK
    varchar50 card_id FK
    varchar255 renewal_benefit_id
    varchar255 renewal_benefit_type
    varchar255 renewal_benefit_component
    varchar255 renewal_value
    numeric renewal_fee_linkage
    numeric minimum_spend_for_renewal_benefit
    varchar255 qualifying_period
    bool activation_required
    varchar255 benefit_delivery_method
    varchar255 redemption_portal
    varchar255 delivery_timeline
    date expiry_date
    varchar255 realistic_value
    timestamptz imported_at
  }
  wb_reward_points {
    uuid id PK
    varchar50 card_id FK
    text reward_rule_id
    varchar255 earn_category
    varchar255 merchant
    varchar255 expense_mode
    varchar255 points_per_rupee
    varchar255 multiplier
    varchar255 base_reward_rate
    varchar255 accelerated_reward_rate
    varchar255 minimum_transaction
    varchar255 monthly_cap_points
    numeric monthly_cap_spend
    varchar255 annual_cap_points
    varchar255 excluded_mccs
    varchar255 excluded_transaction_types
    timestamptz imported_at
    numeric point_value_inr
    int point_validity_months
    numeric redemption_fee_amount
    int min_points_redemption
  }
  wb_roadside_assistance {
    uuid id PK
    varchar50 card_id FK
    varchar255 service_provider
    varchar255 free_service_count
    varchar255 service_types
    numeric geographical_limit
    varchar255 response_time
    numeric additional_service_fee
    timestamptz imported_at
  }
  wb_shopping {
    uuid id PK
    varchar50 card_id FK
    varchar255 merchant
    varchar255 merchant_category
    numeric discount_percent
    numeric cashback_percent
    varchar255 minimum_transaction
    varchar255 maximum_discount
    varchar255 coupon_code
    varchar255 campaign_frequency
    varchar255 online_offline
    text stacking_rule
    timestamptz imported_at
  }
  wb_spa_wellness {
    uuid id PK
    varchar50 card_id FK
    varchar255 spa_provider
    varchar255 spa_location
    varchar255 service_type
    varchar255 free_sessions
    varchar255 session_value
    varchar255 frequency
    numeric discount_percent
    numeric minimum_spend
    varchar255 booking_required
    varchar255 eligible_properties
    varchar255 guest_policy
    timestamptz imported_at
  }
  wb_status_benefits {
    uuid id PK
    varchar50 card_id FK
    varchar255 status_program
    varchar255 status_level
    varchar255 qualification_method
    varchar255 status_validity
    varchar255 upgrade_benefit
    varchar255 late_checkout
    varchar255 breakfast
    varchar255 eligible_properties
    timestamptz imported_at
  }
  wb_token_enabled {
    uuid id PK
    varchar50 card_id FK
    bool available
    varchar255 supported_networks
    varchar255 token_provider
    text notes
    varchar255 source_id
    timestamptz imported_at
  }
  wb_travel {
    uuid id PK
    varchar50 card_id FK
    varchar255 travel_provider
    varchar255 booking_channel
    varchar255 travel_discount
    varchar255 travel_reward_rate
    varchar255 minimum_booking_value
    varchar255 maximum_discount
    varchar255 eligible_products
    varchar255 blackout_period
    varchar255 coupon_code
    varchar255 travel_portal
    timestamptz imported_at
  }
  wb_travel_insurance {
    uuid id PK
    varchar50 card_id FK
    varchar255 policy_type
    varchar255 insurer
    varchar255 policy_number_reference
    numeric coverage_amount
    numeric coverage_currency
    varchar255 activation_trigger
    numeric minimum_ticket_spend
    numeric trip_duration_limit
    numeric geographical_coverage
    numeric deductible
    numeric medical_cover
    numeric baggage_cover
    numeric flight_delay_cover
    numeric cancellation_cover
    text exclusions
    varchar500 claim_process_url
    varchar500 policy_document_url
    timestamptz imported_at
    numeric medical_emergency_cover_amount
    numeric trip_delay_cover_amount
    numeric baggage_loss_cover_amount
  }
  wb_upi {
    uuid id PK
    varchar50 card_id FK
    text notes
    timestamptz imported_at
  }
  wb_welcome {
    uuid id PK
    varchar50 card_id FK
    varchar255 welcome_benefit_id
    varchar255 welcome_benefit_type
    varchar255 welcome_benefit_component
    varchar255 welcome_value
    numeric joining_fee_linkage
    numeric minimum_spend
    numeric spend_period
    bool activation_required
    varchar255 activation_deadline
    varchar255 benefit_delivery_method
    varchar255 redemption_portal
    varchar255 delivery_timeline
    date expiry_date
    varchar255 component_realistic_value
    timestamptz imported_at
  }
  cards ||--o{ wb_movie : "card_id"
  cards ||--o{ offers : "card_id"
  cards ||--o{ mcc_rules : "card_id"
  offers ||--o{ mcc_rules : "offer_id"
  cards ||--o{ wb_airline : "card_id"
  cards ||--o{ wb_airport_transfer : "card_id"
  cards ||--o{ wb_concierge : "card_id"
  cards ||--o{ wb_dining : "card_id"
  cards ||--o{ wb_fee_waiver : "card_id"
  cards ||--o{ wb_token_enabled : "card_id"
  cards ||--o{ wb_fees : "card_id"
  cards ||--o{ wb_forex_international : "card_id"
  cards ||--o{ wb_fuel : "card_id"
  cards ||--o{ wb_golf : "card_id"
  cards ||--o{ wb_hotel : "card_id"
  cards ||--o{ wb_insurance_protection : "card_id"
  cards ||--o{ wb_travel_insurance : "card_id"
  cards ||--o{ wb_lounge : "card_id"
  cards ||--o{ wb_ltf_lifetime_free : "card_id"
  cards ||--o{ wb_milestone : "card_id"
  cards ||--o{ wb_ott_subscription : "card_id"
  cards ||--o{ wb_partner_and_transfer : "card_id"
  cards ||--o{ wb_personal_accident : "card_id"
  cards ||--o{ wb_purchase_protection : "card_id"
  cards ||--o{ wb_renewal_benefit : "card_id"
  cards ||--o{ wb_reward_points : "card_id"
  cards ||--o{ wb_roadside_assistance : "card_id"
  cards ||--o{ wb_shopping : "card_id"
  cards ||--o{ wb_spa_wellness : "card_id"
  cards ||--o{ wb_status_benefits : "card_id"
  cards ||--o{ wb_travel : "card_id"
  cards ||--o{ wb_upi : "card_id"
  cards ||--o{ wb_welcome : "card_id"
```
