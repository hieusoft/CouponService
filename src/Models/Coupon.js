class Coupon {
    constructor(id, code, discountType, discountValue, maxUses, expiryDate, occasion, minPrice) {
        this.id = id;                    
        this.code = code;                
        this.discountType = discountType; 
        this.discountValue = discountValue; 
        this.maxUses = maxUses;          
        this.expiryDate = expiryDate;     
        this.occasion = occasion;         
        this.minPrice = minPrice;         
    }
}

module.exports = Coupon;
