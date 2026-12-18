function perkCheck(){
    let equippedPerksBindings = {
        "perk": [],
        "trinket": [],
        "bindingCount": 0,
        "trinketCount": 0
    }

    if (document.querySelector(".perk_upgrade_bag_sizeup").checked){equippedPerksBindings.perk.push("perk_upgrade_bag_sizeup"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".perk_binding_halfinventory").checked){equippedPerksBindings.perk.push("perk_binding_halfinventory"); equippedPerksBindings.bindingCount++}
    if (document.querySelector(".perk_binding_highgravity").checked){equippedPerksBindings.perk.push("perk_binding_highgravity"); equippedPerksBindings.bindingCount++}
    if (document.querySelector(".perk_binding_hunted").checked){equippedPerksBindings.perk.push("perk_binding_hunted"); equippedPerksBindings.bindingCount++}
    if (document.querySelector(".perk_binding_noperks").checked){equippedPerksBindings.perk.push("perk_binding_noperks"); equippedPerksBindings.bindingCount++}
    if (document.querySelector(".perk_binding_noshops").checked){equippedPerksBindings.perk.push("perk_binding_noshops"); equippedPerksBindings.bindingCount++}
    if (document.querySelector(".perk_binding_pitonsandbeans").checked){equippedPerksBindings.perk.push("perk_binding_pitonsandbeans"); equippedPerksBindings.bindingCount++}
    if (document.querySelector(".perk_binding_roachmode").checked){equippedPerksBindings.perk.push("perk_binding_roachmode"); equippedPerksBindings.bindingCount++}
    if (document.querySelector(".perk_binding_survival").checked){equippedPerksBindings.perk.push("perk_binding_survival"); equippedPerksBindings.bindingCount++}
    if (document.querySelector(".perk_binding_weakarms").checked){equippedPerksBindings.perk.push("perk_binding_weakarms"); equippedPerksBindings.bindingCount++}

    if (document.querySelector(".item_trinket_beta").checked){equippedPerksBindings.trinket.push("item_trinket_beta"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_calmingbuddy").checked){equippedPerksBindings.trinket.push("item_trinket_calmingbuddy"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_carabiner").checked){equippedPerksBindings.trinket.push("item_trinket_carabiner"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_chalk").checked){equippedPerksBindings.trinket.push("item_trinket_chalk"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_climbingshoes").checked){equippedPerksBindings.trinket.push("item_trinket_climbingshoes"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_employeeid").checked){equippedPerksBindings.trinket.push("item_trinket_employeeid"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_headlamp").checked){equippedPerksBindings.trinket.push("item_trinket_headlamp"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_helmet").checked){equippedPerksBindings.trinket.push("item_trinket_helmet"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_massdamper").checked){equippedPerksBindings.trinket.push("item_trinket_massdamper"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_moonrock").checked){equippedPerksBindings.trinket.push("item_trinket_moonrock"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_nugget").checked){equippedPerksBindings.trinket.push("item_trinket_nugget"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_photoofhome").checked){equippedPerksBindings.trinket.push("item_trinket_photoofhome"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_pouch").checked){equippedPerksBindings.trinket.push("item_trinket_pouch"); equippedPerksBindings.trinketCount++}
    if (document.querySelector(".item_trinket_pulsepump").checked){equippedPerksBindings.trinket.push("item_trinket_pulsepump"); equippedPerksBindings.trinketCount++}

    let percentage = (equippedPerksBindings.trinketCount/(equippedPerksBindings.bindingCount+1))*100

    if (document.querySelector('.startingRoom').value == "m3_habitation_ladderwarp_intro"){
        document.querySelector(".trinketsBindings").style.opacity = "25%"
        document.querySelector(".trinketsBindings").style.pointerEvents = "none"

        document.querySelector(".trinketLimit").children[0].textContent = "LA..D DER. ER. DDER"
        document.querySelector(".trinketLimit").style.background = `rgba(211, 11, 11, 1)`
    } else {
        document.querySelector(".trinketsBindings").style.opacity = "100%"
        document.querySelector(".trinketsBindings").style.pointerEvents = "all"

        document.querySelector(".trinketLimit").children[0].textContent = equippedPerksBindings.trinketCount + "/" + (equippedPerksBindings.bindingCount+1)
        document.querySelector(".trinketLimit").style.background = `linear-gradient(90deg,rgba(111, 111, 111, 1) ${percentage}%, rgba(211, 211, 211, 1) ${percentage}%)`

        if (percentage > 100){
            document.querySelector(".trinketLimit").style.background = `rgba(211, 11, 11, 1)`
        }
    }

    return equippedPerksBindings
}

function mixedArea(levels=10, transChance=25, startingRoom="m1_intro_01", debug=false){
    document.querySelector(".commandSuccess").textContent = "Working..."
    let equippedPerksBindings = perkCheck()

    if (equippedPerksBindings.trinketCount > equippedPerksBindings.bindingCount+1){
        return
    }

    let verticalVent = [
        "m3_habitation_endless_shaft_start",
        "m3_delta_pier_intro_01",
        "m3_habitation_lab_ending",
        "hab_labs",
        "transition_habitation_to_silo",
        "transition_habitation_to_rottenduct_01",
        "transition_habitation_to_abyss_01",
        "m3_habitation_endless_breakroom_01",
        // "campaign_interlude_abyss_to_nest_01_prison" // Can break D.Labs lobby + forces entirety of campaign I.Labs
    ]

    let horizontalVent = [
        "transition_abyss_to_silo",
        "m4_abyss_endless_intro_01",
        "m5_nest_endless_transition_intro",
        "s2_garbagechute_start_01"
    ]

    let tallHorizontalVent = [
        //"m5_nest_i4_skip_to_infested_01",
        "campaign_interlude_abyss_to_nest_introclimb_01",
        "campaign_interlude_abyss_to_nest_introclimb_02",
    ]

    let hexHorizontalVent = [
        "m5_nest_trough_endless_start_01",
        "m5_nest_hotzone_endless_start_01",
        "m5_nest_infested_endless_start_01",
        "transition_nest_to_silo",
        "m5_nest_endless_breakroom_01",
        "transition_nest_to_core_01",
    ]

    let region = {
        "silos": {
            "tiles": [
                "m1_silos_storage_01",
                "m1_silos_storage_02",
                "m1_silos_storage_03",
                "m1_silos_storage_04",
                "m1_silos_storage_05",
                "m1_silos_storage_06",
                "m1_silos_storage_07",
                "m1_silos_storage_08",
                "m1_silos_storage_09",
                "m1_silos_storage_10",
                "m1_silos_storage_11",
                "m1_silos_storage_12",
                "m1_silos_storage_13",
                "m1_silos_storage_14",
                "m1_silos_storage_15",
                "m1_silos_storage_16",
                "m1_silos_storage_17",
                "m1_silos_storage_19",
                "m1_silos_storage_20",
                "m1_silos_storage_21",
                "m1_silos_storage_23",
                "m1_silos_storage_24",
                "m1_silos_storage_26",
                "m1_silos_storage_30",
                "m1_silos_air_01",
                "m1_silos_air_02",
                "m1_silos_air_03",
                "m1_silos_air_04",
                "m1_silos_air_05",
                "m1_silos_air_06",
                "m1_silos_air_07",
                "m1_silos_air_08",
                "m1_silos_air_09",
                "m1_silos_air_10",
                "m1_silos_air_11",
                "m1_silos_air_12",
                "m1_silos_air_15",
                "m1_silos_air_17",
                "m1_silos_broken_01",
                "m1_silos_broken_02",
                "m1_silos_broken_03",
                "m1_silos_broken_04",
                "m1_silos_broken_05",
                "m1_silos_broken_06",
                "m1_silos_broken_07",
                "m1_silos_broken_08",
                "m1_silos_broken_09",
                "m1_silos_broken_10",
                "m1_silos_broken_11",
                "m1_silos_broken_12",
                "m1_silos_broken_13",
                "m1_silos_broken_14",
                "m1_silos_broken_15",
                "m1_silos_cold_01",
                "m1_silos_cold_02",
                "m1_silos_cold_03",
                "m1_silos_cold_04",
                "m1_silos_cold_05",
                "m1_silos_cold_06",
                "m1_silos_cold_07",
                "m1_silos_cold_08",
                "m1_silos_cold_09",
                "m1_silos_cold_10",
                "m1_silos_construct_01",
                "m1_silos_construct_02",
                "m1_silos_construct_03",
                "m1_silos_construct_05",
                "m1_silos_safearea_01",
                "m1_silos_safearea_endless_01",
            ],
            "transitions": [
                "transition_silo_to_sink",
                "transition_silo_to_pipeworks_01",
                "campaign_interlude_silo_to_pipeworks_01",
            ]
        }, // COMPLETE
        "sink": {
            "tiles": [
                "s1_tangledsink_01",
                "s1_tangledsink_02",
                "s1_tangledsink_03",
                "s1_tangledsink_04",
                "s1_tangledsink_05",
                "s1_tangledsink_06",
            ],
            "transitions": [
                "transition_sink_to_silo",
                "campaign_interlude_sink_to_pipeworks_01",
                "transition_sink_to_chute",
            ]
        }, // COMPLETE
        "pipeworks": {
            "tiles": [
                "m2_pipeworks_drainage_01",
                "m2_pipeworks_drainage_02",
                "m2_pipeworks_drainage_03",
                "m2_pipeworks_drainage_04",
                "m2_pipeworks_drainage_05",
                "m2_pipeworks_drainage_06",
                "m2_pipeworks_drainage_07",
                "m2_pipeworks_drainage_08",
                "m2_pipeworks_drainage_09",
                "m2_pipeworks_drainage_10",
                "m2_pipeworks_drainage_11",
                "m2_pipeworks_drainage_12",
                "m2_pipeworks_drainage_13",
                "m2_pipeworks_drainage_14",
                "m2_pipeworks_organ_01",
                "m2_pipeworks_organ_02",
                "m2_pipeworks_organ_03",
                "m2_pipeworks_organ_04",
                "m2_pipeworks_organ_05",
                "m2_pipeworks_organ_06",
                "m2_pipeworks_organ_07",
                "m2_pipeworks_organ_08",
                "m2_pipeworks_organ_09",
                "m2_pipeworks_organ_10",
                "m2_pipeworks_organ_11",
                "m2_pipeworks_waste_01",
                "m2_pipeworks_waste_02",
                "m2_pipeworks_waste_03",
                "m2_pipeworks_waste_04",
                "m2_pipeworks_waste_05",
                "m2_pipeworks_waste_06",
                "m2_pipeworks_break_01",
            ],
            "transitions": [
                "m2_pipeworks_organism_entry_01",
                "transition_pipeworks_to_silo",
                "transition_pipeworks_to_habitation",
                [
                    "campaign_interlude_pipeworks_to_habitation_01",
                    "campaign_interlude_pipeworks_to_habitation_02",
                    "campaign_interlude_pipeworks_to_habitation_03",
                ],
                "transition_pipeworks_to_rottenduct_01",
            ]
        }, // COMPLETE
        "organism": {
            "tiles": [
                "m2_pipeworks_organism_01",
                "m2_pipeworks_organism_02",
                "m2_pipeworks_organism_03",
                "m2_pipeworks_organism_04",
                "m2_pipeworks_organism_05",
                "m2_pipeworks_organism_06",
            ],
            "transitions": [
                "m2_pipeworks_organism_exit_01"
            ]
        }, // COMPLETE
        "chute": {
            "tiles": [
                "s2_garbagechute_01",
                "s2_garbagechute_02",
                "s2_garbagechute_03",
                "s2_garbagechute_04",
                // "s2_garbagechute_05", // Loads sideways for some reason?
                "s2_garbagechute_06",
            ],
            "transitions": [
                "s2_garbagechute_end_01",
                "s2_garbagechute_end_01_old",
            ]
        }, // COMPLETE
        "hab_shaft": {
            "tiles": [
                "m3_habitation_shaft_01",
                "m3_habitation_shaft_02",
                "m3_habitation_shaft_03",
                "m3_habitation_shaft_04",
                "m3_habitation_shaft_05",
                "m3_habitation_shaft_06",
                "m3_habitation_shaft_07",
            ],
            "transitions": [
                "m3_habitation_endless_shaft_end",
                "m3_habitation_shaft_to_pier"
            ]
        }, // COMPLETE
        "hab_pier": {
            "tiles": [],
            "transitions": [
                "m3_habitation_lab_lobby"
            ]
        }, // COMPLETE
        "lost_pier": {
            "tiles": [
                "m3_delta_pier_01",
                "m3_delta_pier_02",
                "m3_delta_pier_03",
                "m3_delta_pier_04",
                "m3_delta_pier_05",
                "m3_delta_pier_17",
            ],
            "transitions": [
                "m3_delta_pier_outro_01"
            ]
        }, // COMPLETE
        "hab_labs": {
            "tiles": [
                "m3_habitation_lab_01",
                "m3_habitation_lab_02",
                "m3_habitation_lab_03",
                "m3_habitation_lab_04",
                "m3_habitation_lab_05",
                "m3_habitation_lab_06",
                "m3_habitation_lab_07",
                "m3_habitation_lab_08",
                "m3_habitation_lab_09",
                "m3_habitation_lab_10",
                "m3_habitation_lab_11",
                "m3_habitation_lab_12",
                "m3_habitation_lab_haunted_01",
            ],
            "transitions": verticalVent
        }, // COMPLETE
        "ladder": {
            "tiles": [

            ],
            "transitions": [
                
            ]
        },
        "bodycavity": {
            "tiles": [
                "s3_bodycavity_01",
                "s3_bodycavity_02",
                "s3_bodycavity_chase_01",
                "s3_bodycavity_outro_01",
            ],
            "transitions": [
                "transition_bodycavity_to_rottenduct_01"
            ]
        }, // COMPLETE
        "rottenduct": {
            "tiles": [
                "s3_rottenduct_01",
                "s3_rottenduct_02",
                "s3_rottenduct_03",
                "s3_rottenduct_04",
                "s3_rottenduct_05",
                "s3_rottenduct_endless_break_01"
            ],
            "transitions": [
                "transition_rottenduct_to_bodycavity_01",
                "transition_rottenduct_to_habitation_01",
                "transition_rottenduct_to_pipeworks_01",
                "campaign_interlude_duct_to_abyss_01",
            ]
        }, // COMPLETE
        "abyss": {
            "tiles": [
                "m4_abyss_transit_01",
                "m4_abyss_transit_02",
                "m4_abyss_transit_03",
                "m4_abyss_transit_04",
                "m4_abyss_transit_05",
                "m4_abyss_transit_06",
                "m4_abyss_transit_07",
                "m4_abyss_handle_01",
                "m4_abyss_handle_02",
                "m4_abyss_handle_03",
                "m4_abyss_handle_hand_01",
                "m4_abyss_garden_01",
                "m4_abyss_garden_02",
                "m4_abyss_garden_03",
                "m4_abyss_garden_04",
                "m4_abyss_garden_05",
                "m4_abyss_garden_06",
            ],
            "transitions": [
                "m4_abyss_outro_01"
            ]
        }, // WIP
        "nest_infested": {
            "tiles": [
                "m5_nest_infested_01",
                "m5_nest_infested_02",
                "m5_nest_infested_03",
                "m5_nest_infested_04",
                "m5_nest_infested_05",
            ],
            "transitions": [
                "m5_nest_infested_endless_end_01",
                "m5_nest_transition_infested_to_trough_01"
            ]
        },
        "nest_hotzone": {
            "tiles": [
                "m5_nest_hotzone_01",
                "m5_nest_hotzone_02",
                "m5_nest_hotzone_03",
                "m5_nest_hotzone_04",
            ],
            "transitions": [
                "m5_nest_hotzone_endless_end_01",
                "m5_nest_transition_hotzone_to_trough_01",
            ]
        },
        "nest_trough": {
            "tiles": [
                "m5_nest_trough_01",
                "m5_nest_trough_02",
                "m5_nest_trough_03",
                "m5_nest_trough_04",
                "m5_nest_trough_05",
                "m5_nest_trough_06",
                "m5_nest_trough_07",
                "m5_nest_trough_08",
            ],
            "transitions": [
                "m5_nest_trough_ending_01",
                "m5_nest_trough_endless_end_01"
            ]
        },
        "core": {
            "tiles": [
                "m6_core_interrupt_01",
                "m6_core_interrupt_02",
                "m6_core_interrupt_03",
                "m6_core_interrupt_04",
                "m6_core_interrupt_electric_02",
                "m6_core_interrupt_electric_03",
                "m6_core_interrupt_electric_05",
                "m6_core_production_01",
                "m6_core_production_02",
                "m6_core_production_03",
                "m6_core_production_halls_01",
                "m6_core_production_halls_02",
                "m6_core_production_halls_03",
                "m6_core_stress_intro_01",
                "m6_core_stress_p1_endless_intro",
                "m6_core_stress_p2_01",
                "m6_core_stress_p2_02",
                "m6_core_stress_p3_01",
                "m6_core_endless_break_01",
            ],
            "transitions": [
                "transition_core_to_silos_01",
                "transition_core_to_nest_01",
                "m6_core_outro_start_01",
            ]
        },
        "chimney_frigid": {
            "tiles": [
                "mx_chimney_frigid_01",
                "mx_chimney_frigid_02",
                "mx_chimney_frigid_03",
                "mx_chimney_frigid_04",
                "mx_chimney_frigid_05",
                "mx_chimney_crystal_01",
                "mx_chimney_crystal_02",
                "mx_chimney_crystal_03",
                "mx_chimney_glacial_01",
                "mx_chimney_glacial_02",
                "mx_chimney_glacial_03",
                "mx_chimney_gift_01",
                "mx_chimney_gift_02",
                "mx_chimney_looproom_01",
            ],
            "transitions": ["mx_chimney_interlude_01"]
        },
        "chimney_icebox": {
            "tiles": [
                "mx_chimney_icebox_01",
                "mx_chimney_icebox_02",
                "mx_chimney_icebox_03",
            ],
            "transitions": ["mx_chimney_transition_icebox_to_spire_01"]
        },
        "chimney_spire": {
            "tiles": [
                "mx_chimney_spire_01",
                "mx_chimney_spire_02",
                "mx_chimney_spire_03",
            ],
            "transitions": ["mx_chimney_transition_spire_to_shelf_01"]
        },
        "chimney_shelf": {
            "tiles": [
                "mx_chimney_shelf_01",
                "mx_chimney_shelf_02",
                "mx_chimney_shelf_03",
            ],
            "transitions": ["mx_chimney_transition_shelf_to_frigid_01"]
        },
        "ladder": {
            "tiles": [
                "m3_habitation_ladderwarp_clean_01",
                "m3_habitation_ladderwarp_500m_01",
                "m3_habitation_ladderwarp_decrepit_01",
                "m3_habitation_ladderwarp_decrepit_02",
                "m3_habitation_ladderwarp_decrepit_03",
                "m3_habitation_ladderwarp_1000m_01",
                "m3_habitation_ladderwarp_corrupted_01",
                "m3_habitation_ladderwarp_corrupted_02",
                "m3_habitation_ladderwarp_corrupted_03",
            ],
            "transitions": ["m3_habitation_ladderwarp_1500m_01"]
        },
        "ladder_void": {
            "tiles": [
                "m3_habitation_ladderwarp_void_01",
                "m3_habitation_ladderwarp_void_02",
                "m3_habitation_ladderwarp_void_03",
                "m3_habitation_ladderwarp_void_04",
                "m3_habitation_ladderwarp_void_05",
                "m3_habitation_ladderwarp_void_06",
            ],
            "transitions": ["m3_habitation_ladderwarp_loop"]
        },
    }

    let connections = {
        // Silos
        "silos": "silos",
        "m1_intro_01": "silos",
        "m1_intro_01_endless": "silos",
        "m1_silos_cold_intro_01": "silos",
        "transition_sink_to_silo": "silos",
        "transition_pipeworks_to_silo": "silos",
        "transition_habitation_to_silo": "silos",
        "transition_abyss_to_silo": "silos",
        "transition_nest_to_silo": "silos",
        "transition_core_to_silos_01": "silos",

        // Sink
        "sink": "sink",
        "transition_silo_to_sink": "sink",
        "s1_tangledsink_intro_01": "sink",

        // Pipeworks
        "pipeworks": "pipeworks",
        "transition_silo_to_pipeworks_01": "pipeworks",
        "campaign_interlude_silo_to_pipeworks_01": "pipeworks",
        "campaign_interlude_sink_to_pipeworks_01": "pipeworks",
        "m2_pipeworks_organism_exit_01": "pipeworks",
        "transition_rottenduct_to_pipeworks_01": "pipeworks",

        // Organism
        "organism": "organism",
        "m2_pipeworks_organism_entry_01": "organism",

        // Chute
        "chute": "chute",
        "s2_garbagechute_start_01": "chute",
        "transition_sink_to_chute": "chute",

        // Hab Transition
        "campaign_interlude_pipeworks_to_habitation_01": ["m3_habitation_entryway_01"],
        "campaign_interlude_pipeworks_to_habitation_02": ["m3_habitation_entryway_01"],
        "campaign_interlude_pipeworks_to_habitation_03": ["m3_habitation_entryway_01"],
        "m3_habitation_entryway_01": ["m3_habitation_shaft_intro"],
        "m3_habitation_endless_start": verticalVent,

        // Hab Shaft
        "hab_shaft": "hab_shaft",
        "s2_garbagechute_end_01": ["campaign_interlude_chute_to_habitation"],
        "s2_garbagechute_end_01_old": ["campaign_interlude_chute_to_habitation"],
        "campaign_interlude_chute_to_habitation": "hab_shaft",
        "m3_habitation_shaft_intro": "hab_shaft",
        "transition_pipeworks_to_habitation": verticalVent,
        "m3_habitation_endless_shaft_start": "hab_shaft",
        "m3_habitation_endless_shaft_end": verticalVent,

        // Hab Pier
        "hab_pier": "hab_pier",
        "m3_habitation_shaft_to_pier": ["m3_habitation_pier_entrance_01"],
        "m3_habitation_pier_entrance_01": [
            "m3_habitation_pier_01",
            "m3_habitation_pier_02",
            "m3_habitation_pier_03",
            "m3_habitation_pier_04",
            "m3_habitation_pier_06"
        ],
        
        "m3_habitation_pier_01": ["m3_habitation_lab_lobby"],
        "m3_habitation_pier_02": ["m3_habitation_lab_lobby"],
        "m3_habitation_pier_03": ["m3_habitation_lab_lobby"],
        "m3_habitation_pier_04": ["m3_habitation_lab_lobby"],
        "m3_habitation_pier_06": ["m3_habitation_lab_lobby"],

        // Hab Lost Pier
        "lost_pier": "lost_pier",
        "m3_delta_pier_intro_01": "lost_pier",
        "m3_delta_pier_outro_01": verticalVent,

        // Hab Labs
        "hab_labs": "hab_labs",
        "m3_habitation_lab_lobby": "hab_labs",
        "m3_habitation_endless_breakroom_01": verticalVent,

        // Rotten Duct
        "rottenduct": "rottenduct",
        "s3_rottenduct_endless_start_01": "rottenduct",
        "transition_pipeworks_to_rottenduct_01": "rottenduct",
        "transition_habitation_to_rottenduct_01": "rottenduct",
        "transition_bodycavity_to_rottenduct_01": "rottenduct",
        "transition_rottenduct_to_habitation_01": verticalVent,

        // Body Cavity
        "bodycavity": "bodycavity",
        "transition_rottenduct_to_bodycavity_01": "bodycavity",

        // Abyss
        "abyss": "abyss",
        "m3_habitation_lab_ending": ["campaign_interlude_habitation_to_abyss_01"],
        "campaign_interlude_habitation_to_abyss_01": "abyss",
        "m4_abyss_endless_start_01": "abyss",
        "transition_habitation_to_abyss_01": horizontalVent,
        "campaign_interlude_duct_to_abyss_01": horizontalVent,
        "m4_abyss_endless_intro_01": "abyss",
        "m4_abyss_outro_01": [
            "m4_abyss_endless_breakroom_01",
            "campaign_interlude_abyss_to_nest_01_safearea"
        ],
        "m4_abyss_endless_breakroom_01": horizontalVent,

        // Nest
        "campaign_interlude_abyss_to_nest_01_safearea": tallHorizontalVent,
        "campaign_interlude_abyss_to_nest_introclimb_01": verticalVent,
        "campaign_interlude_abyss_to_nest_introclimb_02": verticalVent,
        //"campaign_interlude_abyss_to_nest_01_prison": ["m5_nest_trough_entrance_01"], // Can break D.Labs lobby + forces entirety of campaign I.Labs
        "nest_infested": "nest_infested",
        "m5_nest_infested_endless_start_01": "nest_infested",
        "m5_nest_infested_endless_end_01": hexHorizontalVent,
        "m5_nest_transition_infested_to_trough_01": ["m5_nest_trough_entrance_01"],
        "nest_hotzone": "nest_hotzone",
        "m5_nest_hotzone_endless_start_01": "nest_hotzone",
        "m5_nest_hotzone_endless_end_01": hexHorizontalVent,
        "m5_nest_transition_hotzone_to_trough_01": ["m5_nest_trough_entrance_01"],
        "nest_trough": "nest_trough",
        "m5_nest_trough_entrance_01": "nest_trough",
        "m5_nest_trough_endless_start_01": "nest_trough",
        "m5_nest_i4_skip_to_infested_01": "nest_trough",
        "m5_nest_trough_ending_01": ["m5_nest_endescape_01"],
        "m5_nest_endescape_01": ["campaign_interlude_nest_to_core_01_safearea"],
        "m5_nest_endless_start": hexHorizontalVent,
        "m5_nest_trough_endless_end_01": hexHorizontalVent,
        "m5_nest_endless_transition_intro": hexHorizontalVent,
        "m5_nest_endless_breakroom_01": hexHorizontalVent,

        // Core
        "core": "core",
        "m6_core_endless_start_01": "core",
        "campaign_interlude_nest_to_core_01_safearea": "core",
        "transition_nest_to_core_01": "core",
        "transition_core_to_nest_01": hexHorizontalVent,
        "m6_core_stress_intro_01": [
            "m6_core_stress_p1_01",
            "m6_core_stress_p1_02",
        ],
        "m6_core_stress_p1_endless_intro": [
            "m6_core_stress_p1_01",
            "m6_core_stress_p1_02",
        ],
        "m6_core_stress_p1_01": "core",
        "m6_core_stress_p1_02": "core",
        "m6_core_outro_start_01": verticalVent,

        // Chimney
        "chimney_frigid": "chimney_frigid",
        "mx_chimney_start_01": "chimney_frigid",
        "mx_chimney_transition_shelf_to_frigid_01": "chimney_frigid",

        "chimney_icebox": "chimney_icebox",
        "mx_chimney_interlude_01": "chimney_icebox",

        "chimney_spire": "chimney_spire",
        "mx_chimney_transition_icebox_to_spire_01": "chimney_spire",

        "chimney_shelf": "chimney_shelf",
        "mx_chimney_transition_spire_to_shelf_01": "chimney_shelf",

        // Ladder
        "ladder": "ladder",
        "m3_habitation_ladderwarp_intro": "ladder",
        "m3_habitation_ladderwarp_loop": "ladder",

        "ladder_void": "ladder_void",
        "m3_habitation_ladderwarp_1500m_01": "ladder_void",
    }

    let trinketBinding = {
        "binding": [
            "perk_binding_halfinventory",
            "perk_binding_highgravity",
            "perk_binding_hunted",
            "perk_binding_noperks",
            "perk_binding_noshops",
            "perk_binding_pitonsandbeans",
            "perk_binding_roachmode",
            "perk_binding_survival",
            "perk_binding_weakarms",
        ],
        "trinket": [
            "item_trinket_beta",
            "item_trinket_calmingbuddy",
            "item_trinket_carabiner",
            "item_trinket_chalk",
            "item_trinket_climbingshoes",
            "item_trinket_employeeid",
            "item_trinket_headlamp",
            "item_trinket_helmet",
            "item_trinket_massdamper",
            "item_trinket_moonrock",
            "item_trinket_nugget",
            "item_trinket_photoofhome",
            "item_trinket_pouch",
            "item_trinket_pulsepump"
        ],
        "perk": [
            "perk_upgrade_bag_sizeup"
        ]
    }
    
    let start = "loadlevels "
    let level = startingRoom
    let lastTransition = ""

    let path = []

    let lastIsTransition = true

    if (document.querySelector(".hardmode").checked){start += "hardmode "}
    if (document.querySelector(".ironknuckle").checked){start += "ironknuckle "}
    if (document.querySelector(".unlimited").checked){start += "unlimited "}

    start += startingRoom

    transChance = (100-transChance)/100

    for (let x = 0; x < levels; x++){
        let regions = Object.keys(region)

        if (connections[level] == undefined){
            for (let y = 0; y < regions.length; y++){
                if (region[regions[y]].tiles.includes(level)){
                    level = regions[y]
                
                    if (path.length == 0){
                        path.push([regions[y], 1])
                    } else if (path[path.length-1][0] != regions[y]){
                        path.push([regions[y], 1])
                    } else {
                        path[path.length-1][1]++
                    }
                }
            }
            if (connections[level] == undefined){
                console.log(level)
                continue
            }
        }

        let newLevel = level

        while (regions.includes(newLevel) || newLevel == level){
            if (typeof connections[newLevel] == "object"){
                newLevel = randomListItem(connections[newLevel])
                lastIsTransition = true
            } else if (Math.random() > transChance && !lastIsTransition){
                newLevel = randomListItem(region[connections[newLevel]].transitions)

                if (typeof newLevel == "object"){
                    newLevel = randomListItem(newLevel)
                }

                lastIsTransition = true
                lastTransition = newLevel
            } else {
                newLevel = randomListItem(region[connections[newLevel]].tiles)
                lastIsTransition = false
            }
        }

        //newLevel = randomListItem(connections[level])

        if (newLevel)
        start += " " + newLevel
        level = newLevel
    }

    if (startingRoom != "m3_habitation_ladderwarp_intro"){
        if (equippedPerksBindings.perk.length != 0){
            start += ("; addperk " + equippedPerksBindings.perk.join(" "))
        }

        if (equippedPerksBindings.trinket.length != 0){
            start += ("; spawnitem " + equippedPerksBindings.trinket.join(" "))
        }

        if (debug){start += "; noclip; godmode; fullbright"}

        if (startingRoom == "m3_habitation_lab_ending"){
            start += "; deathgoo-goaway"
        }
    }

    document.querySelector(".output").style.display = "block"

    document.querySelector(".spoiler").style.display = "block"
    document.querySelector(".spoiler2").style.display = "block"

    document.querySelector(".commandSuccess").textContent = "Generated Successfully!"

    document.querySelector('.path').innerHTML = ""
    for (let x = 0; x < path.length; x++){
        document.querySelector('.path').innerHTML += path[x][0] + " (x" + path[x][1] + ")<br>"
    }
    
    return start
}

perkCheck()